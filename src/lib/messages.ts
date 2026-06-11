import { supabase, isSupabaseConfigured } from "./supabase";
import { Message } from "@/types";

export async function getMessages(bookingId: string): Promise<Message[]> {
  if (!isSupabaseConfigured) return [];

  const { data, error } = await supabase
    .from("messages")
    .select("*, sender:public_profiles!sender_id(*)")
    .eq("booking_id", bookingId)
    .order("created_at", { ascending: true });

  if (error) throw error;
  return data as Message[];
}

export async function sendMessage(data: {
  booking_id: string;
  sender_id: string;
  recipient_id: string;
  body: string;
}): Promise<Message> {
  const { data: message, error } = await supabase
    .from("messages")
    .insert(data)
    .select()
    .single();

  if (error) throw error;
  return message as Message;
}

export async function markAsRead(messageId: string): Promise<void> {
  await supabase
    .from("messages")
    .update({ read_at: new Date().toISOString() })
    .eq("id", messageId);
}

export async function getUnreadCount(userId: string): Promise<number> {
  if (!isSupabaseConfigured) return 0;

  const { count, error } = await supabase
    .from("messages")
    .select("*", { count: "exact", head: true })
    .eq("recipient_id", userId)
    .is("read_at", null);

  if (error) return 0;
  return count || 0;
}

export async function getThreads(userId: string): Promise<{ booking_id: string; last_message: Message; unread_count: number }[]> {
  if (!isSupabaseConfigured) return [];

  // Get all messages for user, grouped by booking
  const { data, error } = await supabase
    .from("messages")
    .select("*, sender:public_profiles!sender_id(*)")
    .or(`sender_id.eq.${userId},recipient_id.eq.${userId}`)
    .order("created_at", { ascending: false });

  if (error) return [];

  const threads = new Map<string, { booking_id: string; last_message: Message; unread_count: number }>();

  for (const msg of data as Message[]) {
    if (!threads.has(msg.booking_id)) {
      threads.set(msg.booking_id, {
        booking_id: msg.booking_id,
        last_message: msg,
        unread_count: 0,
      });
    }
    if (msg.recipient_id === userId && !msg.read_at) {
      const thread = threads.get(msg.booking_id)!;
      thread.unread_count++;
    }
  }

  return Array.from(threads.values());
}

export function subscribeToMessages(
  bookingId: string,
  callback: (message: Message) => void
) {
  if (!isSupabaseConfigured) return { unsubscribe: () => {} };

  const channel = supabase
    .channel(`messages:${bookingId}`)
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "messages",
        filter: `booking_id=eq.${bookingId}`,
      },
      (payload) => callback(payload.new as Message)
    )
    .subscribe();

  return {
    unsubscribe: () => supabase.removeChannel(channel),
  };
}
