import { supabase, isSupabaseConfigured } from "./supabase";
import { Turnover } from "@/types";
import { demoTurnoverData } from "./sample-turnover-data";

export async function getTurnovers(): Promise<Turnover[]> {
  if (!isSupabaseConfigured) return demoTurnoverData.getTurnovers();

  const { data, error } = await supabase
    .from("turnovers")
    .select("*, property:rental_properties!property_id(*)")
    .order("checkout_date");

  if (error) throw error;
  return data as Turnover[];
}

export async function getTurnover(id: string): Promise<Turnover | null> {
  if (!isSupabaseConfigured) return demoTurnoverData.getTurnover(id);

  const { data, error } = await supabase
    .from("turnovers")
    .select("*, property:rental_properties!property_id(*)")
    .eq("id", id)
    .single();

  if (error) return null;
  return data as Turnover;
}

export async function getTodayTurnovers(): Promise<Turnover[]> {
  const all = await getTurnovers();
  const today = new Date().toISOString().split("T")[0];
  return all.filter((t) => t.checkout_date === today);
}

export async function getUpcomingTurnovers(): Promise<Turnover[]> {
  const all = await getTurnovers();
  const today = new Date().toISOString().split("T")[0];
  return all.filter((t) => t.checkout_date >= today && t.status !== "completed");
}

export async function createTurnover(
  turnover: Omit<Turnover, "id" | "created_at" | "updated_at" | "property">
): Promise<Turnover> {
  if (!isSupabaseConfigured) return demoTurnoverData.insertTurnover(turnover);

  const { data, error } = await supabase
    .from("turnovers")
    .insert(turnover)
    .select("*, property:rental_properties!property_id(*)")
    .single();

  if (error) throw error;
  return data as Turnover;
}

export async function updateTurnover(
  id: string,
  updates: Partial<Turnover>
): Promise<Turnover | null> {
  if (!isSupabaseConfigured) {
    // For demo, update in-place
    const all = demoTurnoverData.getTurnovers();
    const t = all.find((t) => t.id === id);
    if (!t) return null;
    return { ...t, ...updates };
  }

  const { data, error } = await supabase
    .from("turnovers")
    .update(updates)
    .eq("id", id)
    .select("*, property:rental_properties!property_id(*)")
    .single();

  if (error) throw error;
  return data as Turnover;
}

export async function deleteTurnover(id: string): Promise<void> {
  if (!isSupabaseConfigured) {
    demoTurnoverData.deleteTurnover(id);
    return;
  }

  const { error } = await supabase
    .from("turnovers")
    .delete()
    .eq("id", id);

  if (error) throw error;
}
