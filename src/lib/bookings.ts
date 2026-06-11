import { supabase, isSupabaseConfigured } from "./supabase";
import { Booking } from "@/types";

// Pricing and status transitions are computed and enforced server-side by the
// create_booking_request / set_booking_status SECURITY DEFINER RPCs (see
// sql/007-security-remediation.sql). The client never sends monetary values or
// writes booking rows directly -- those columns are recomputed from the
// canonical listing row in the database, so a malicious client cannot set an
// arbitrary total_price, host_payout, or status.
export async function createBookingRequest(data: {
  listing_id: string;
  event_date: string;
  start_time: string;
  end_time: string;
  total_hours: number;
  event_type?: string;
  event_description?: string;
  guest_count?: number;
  end_date?: string;
}): Promise<Booking> {
  const { data: booking, error } = await supabase.rpc("create_booking_request", {
    p_listing_id: data.listing_id,
    p_event_date: data.event_date,
    p_start_time: data.start_time,
    p_end_time: data.end_time,
    p_total_hours: data.total_hours,
    p_event_type: data.event_type ?? null,
    p_event_description: data.event_description ?? null,
    p_guest_count: data.guest_count ?? null,
    p_end_date: data.end_date ?? null,
  });

  if (error) throw error;
  return booking as Booking;
}

export async function approveBooking(id: string, message?: string): Promise<Booking> {
  const { data, error } = await supabase.rpc("set_booking_status", {
    p_booking_id: id,
    p_status: "approved",
    p_message: message ?? null,
  });

  if (error) throw error;
  return data as Booking;
}

export async function declineBooking(id: string, message?: string): Promise<Booking> {
  const { data, error } = await supabase.rpc("set_booking_status", {
    p_booking_id: id,
    p_status: "declined",
    p_message: message ?? null,
  });

  if (error) throw error;
  return data as Booking;
}

export async function cancelBooking(id: string, reason?: string): Promise<Booking> {
  const { data, error } = await supabase.rpc("set_booking_status", {
    p_booking_id: id,
    p_status: "cancelled",
    p_message: reason ?? null,
  });

  if (error) throw error;
  return data as Booking;
}

export async function completeBooking(id: string): Promise<Booking> {
  const { data, error } = await supabase.rpc("set_booking_status", {
    p_booking_id: id,
    p_status: "completed",
    p_message: null,
  });

  if (error) throw error;
  return data as Booking;
}

export async function getRenterBookings(renterId: string): Promise<Booking[]> {
  if (!isSupabaseConfigured) return [];

  const { data, error } = await supabase
    .from("bookings")
    .select("*, listing:listings(*), host:public_profiles!host_id(*)")
    .eq("renter_id", renterId)
    .order("event_date", { ascending: false });

  if (error) throw error;
  return data as Booking[];
}

export async function getHostBookings(hostId: string): Promise<Booking[]> {
  if (!isSupabaseConfigured) return [];

  const { data, error } = await supabase
    .from("bookings")
    .select("*, listing:listings(*), renter:public_profiles!renter_id(*)")
    .eq("host_id", hostId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data as Booking[];
}

export async function getBooking(id: string): Promise<Booking | null> {
  if (!isSupabaseConfigured) return null;

  const { data, error } = await supabase
    .from("bookings")
    .select("*, listing:listings(*), renter:public_profiles!renter_id(*), host:public_profiles!host_id(*)")
    .eq("id", id)
    .single();

  if (error) return null;
  return data as Booking;
}
