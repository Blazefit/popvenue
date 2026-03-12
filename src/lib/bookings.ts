import { supabase, isSupabaseConfigured } from "./supabase";
import { Booking } from "@/types";
import { SERVICE_FEE_PERCENT, HOST_FEE_PERCENT } from "./constants";

export async function createBookingRequest(data: {
  listing_id: string;
  renter_id: string;
  host_id: string;
  event_date: string;
  start_time: string;
  end_time: string;
  total_hours: number;
  hourly_rate: number;
  cleaning_fee: number;
  event_type?: string;
  event_description?: string;
  guest_count?: number;
}): Promise<Booking> {
  const subtotal = data.hourly_rate * data.total_hours;
  const serviceFee = Math.round(subtotal * SERVICE_FEE_PERCENT);
  const hostPayout = subtotal - Math.round(subtotal * HOST_FEE_PERCENT);

  const { data: booking, error } = await supabase
    .from("bookings")
    .insert({
      ...data,
      subtotal,
      service_fee: serviceFee,
      host_payout: hostPayout,
      security_deposit: 0,
      total_price: subtotal + serviceFee + data.cleaning_fee,
      status: "pending",
    })
    .select()
    .single();

  if (error) throw error;
  return booking as Booking;
}

export async function approveBooking(id: string, message?: string): Promise<Booking> {
  const { data, error } = await supabase
    .from("bookings")
    .update({
      status: "approved",
      host_message: message || null,
      approved_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data as Booking;
}

export async function declineBooking(id: string, message?: string): Promise<Booking> {
  const { data, error } = await supabase
    .from("bookings")
    .update({
      status: "declined",
      host_message: message || null,
      declined_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data as Booking;
}

export async function cancelBooking(id: string, reason?: string): Promise<Booking> {
  const { data, error } = await supabase
    .from("bookings")
    .update({
      status: "cancelled",
      cancellation_reason: reason || null,
      cancelled_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data as Booking;
}

export async function completeBooking(id: string): Promise<Booking> {
  const { data, error } = await supabase
    .from("bookings")
    .update({
      status: "completed",
      completed_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data as Booking;
}

export async function getRenterBookings(renterId: string): Promise<Booking[]> {
  if (!isSupabaseConfigured) return [];

  const { data, error } = await supabase
    .from("bookings")
    .select("*, listing:listings(*), host:profiles!host_id(*)")
    .eq("renter_id", renterId)
    .order("event_date", { ascending: false });

  if (error) throw error;
  return data as Booking[];
}

export async function getHostBookings(hostId: string): Promise<Booking[]> {
  if (!isSupabaseConfigured) return [];

  const { data, error } = await supabase
    .from("bookings")
    .select("*, listing:listings(*), renter:profiles!renter_id(*)")
    .eq("host_id", hostId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data as Booking[];
}

export async function getBooking(id: string): Promise<Booking | null> {
  if (!isSupabaseConfigured) return null;

  const { data, error } = await supabase
    .from("bookings")
    .select("*, listing:listings(*), renter:profiles!renter_id(*), host:profiles!host_id(*)")
    .eq("id", id)
    .single();

  if (error) return null;
  return data as Booking;
}
