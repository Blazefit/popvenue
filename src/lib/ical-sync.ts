import { isSupabaseConfigured } from "./supabase";
import { supabase } from "./supabase";
import { RentalProperty } from "@/types";
import { demoTurnoverData } from "./sample-turnover-data";

const CORS_PROXY = "https://corsproxy.io/?";

interface IcalEvent {
  dtstart: string | null;
  dtend: string | null;
  summary: string | null;
  description: string | null;
  uid: string | null;
}

interface SyncResult {
  success: boolean;
  created: number;
  skipped: number;
  total: number;
  message: string;
}

// ── iCal Parser ──────────────────────────────────────────────

function parseIcal(icalText: string): IcalEvent[] {
  const events: IcalEvent[] = [];
  const lines = icalText.replace(/\r\n /g, "").replace(/\r/g, "").split("\n");

  let inEvent = false;
  let event: Partial<IcalEvent> = {};

  for (const line of lines) {
    if (line === "BEGIN:VEVENT") {
      inEvent = true;
      event = {};
    } else if (line === "END:VEVENT") {
      inEvent = false;
      if (event.dtstart) events.push(event as IcalEvent);
    } else if (inEvent) {
      const colonIdx = line.indexOf(":");
      if (colonIdx === -1) continue;
      const key = line.substring(0, colonIdx).split(";")[0].toUpperCase();
      const value = line.substring(colonIdx + 1).trim();

      switch (key) {
        case "DTSTART": event.dtstart = parseIcalDate(value); break;
        case "DTEND": event.dtend = parseIcalDate(value); break;
        case "SUMMARY": event.summary = value; break;
        case "DESCRIPTION": event.description = value; break;
        case "UID": event.uid = value; break;
      }
    }
  }

  return events;
}

function parseIcalDate(value: string): string | null {
  const clean = value.replace(/[^0-9T]/g, "");
  if (clean.length >= 8) {
    return `${clean.substring(0, 4)}-${clean.substring(4, 6)}-${clean.substring(6, 8)}`;
  }
  return null;
}

// ── Turnover Generation ──────────────────────────────────────

function generateTurnoversFromEvents(events: IcalEvent[], propertyId: string) {
  const bookings = events
    .filter((e) => {
      const summary = (e.summary ?? "").toLowerCase();
      return !summary.includes("not available") && !summary.includes("blocked");
    })
    .sort((a, b) => (a.dtstart ?? "").localeCompare(b.dtstart ?? ""));

  const turnovers: {
    property_id: string;
    checkout_date: string;
    checkin_date: string | null;
    guest_name_out: string | null;
    guest_name_in: string | null;
    status: "upcoming";
  }[] = [];

  const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString().split("T")[0];

  for (let i = 0; i < bookings.length; i++) {
    const current = bookings[i];
    const next = bookings[i + 1];

    const checkoutDate = current.dtend;
    if (!checkoutDate || checkoutDate < weekAgo) continue;

    turnovers.push({
      property_id: propertyId,
      checkout_date: checkoutDate,
      checkin_date: next?.dtstart ?? null,
      guest_name_out: extractGuestName(current.summary),
      guest_name_in: next ? extractGuestName(next.summary) : null,
      status: "upcoming",
    });
  }

  return turnovers;
}

function extractGuestName(summary: string | null): string | null {
  if (!summary) return null;
  if (summary.toLowerCase().startsWith("reserved")) {
    const parts = summary.split(" - ");
    return parts.length > 1 ? parts.slice(1).join(" - ").trim() : "Reserved";
  }
  if (summary.toLowerCase() === "booked") return "Booked";
  const booked = summary.match(/^Booked\s*-\s*(.+)/i);
  if (booked) return booked[1].trim();
  return summary.trim();
}

// ── Sync Logic ───────────────────────────────────────────────

export async function syncProperty(
  propertyId: string,
  icalUrl: string | null,
  userId: string
): Promise<SyncResult> {
  if (!icalUrl) {
    return { success: false, created: 0, skipped: 0, total: 0, message: "No iCal URL set for this property" };
  }

  try {
    let icalText: string;

    if (!isSupabaseConfigured) {
      const demo = demoTurnoverData.getDemoIcal(propertyId);
      if (!demo) return { success: false, created: 0, skipped: 0, total: 0, message: "No demo iCal data for this property" };
      icalText = demo;
    } else {
      const response = await fetch(CORS_PROXY + encodeURIComponent(icalUrl));
      if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      icalText = await response.text();
    }

    const events = parseIcal(icalText);
    if (events.length === 0) {
      return { success: true, created: 0, skipped: 0, total: 0, message: "No bookings found in calendar" };
    }

    const newTurnovers = generateTurnoversFromEvents(events, propertyId);

    // Get existing turnovers to dedup
    let existingDates: string[];
    if (!isSupabaseConfigured) {
      existingDates = demoTurnoverData
        .getTurnovers()
        .filter((t) => t.property_id === propertyId)
        .map((t) => t.checkout_date);
    } else {
      const { data } = await supabase
        .from("turnovers")
        .select("checkout_date")
        .eq("property_id", propertyId);
      existingDates = (data ?? []).map((d: { checkout_date: string }) => d.checkout_date);
    }

    const toCreate = newTurnovers.filter((nt) => !existingDates.includes(nt.checkout_date));

    let created = 0;
    for (const turnover of toCreate) {
      if (!isSupabaseConfigured) {
        demoTurnoverData.insertTurnover({
          user_id: userId,
          property_id: turnover.property_id,
          checkout_date: turnover.checkout_date,
          checkin_date: turnover.checkin_date,
          guest_name_out: turnover.guest_name_out,
          guest_name_in: turnover.guest_name_in,
          status: turnover.status,
          notes: null,
        });
        created++;
      } else {
        const { error } = await supabase.from("turnovers").insert({
          user_id: userId,
          property_id: turnover.property_id,
          checkout_date: turnover.checkout_date,
          checkin_date: turnover.checkin_date,
          guest_name_out: turnover.guest_name_out,
          guest_name_in: turnover.guest_name_in,
          notes: null,
          status: turnover.status,
        });
        if (!error) created++;
      }
    }

    return {
      success: true,
      created,
      skipped: newTurnovers.length - toCreate.length,
      total: events.length,
      message:
        created > 0
          ? `Synced! ${created} new turnover${created > 1 ? "s" : ""} created.`
          : newTurnovers.length === 0
          ? "No upcoming turnovers in feed."
          : "All turnovers already exist.",
    };
  } catch (err) {
    return {
      success: false,
      created: 0,
      skipped: 0,
      total: 0,
      message: "Sync failed: " + (err instanceof Error ? err.message : String(err)),
    };
  }
}

export async function syncAllProperties(
  properties: RentalProperty[],
  userId: string
): Promise<{ property: string; result: SyncResult }[]> {
  const results: { property: string; result: SyncResult }[] = [];

  for (const prop of properties) {
    if (prop.ical_url) {
      const result = await syncProperty(prop.id, prop.ical_url, userId);
      results.push({ property: prop.name, result });
    }
  }

  return results;
}
