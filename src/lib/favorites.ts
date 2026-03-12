import { supabase, isSupabaseConfigured } from "./supabase";

export async function toggleFavorite(userId: string, listingId: string): Promise<boolean> {
  if (!isSupabaseConfigured) return false;

  // Check if already favorited
  const { data: existing } = await supabase
    .from("favorites")
    .select("id")
    .eq("user_id", userId)
    .eq("listing_id", listingId)
    .single();

  if (existing) {
    await supabase.from("favorites").delete().eq("id", existing.id);
    return false;
  } else {
    await supabase.from("favorites").insert({ user_id: userId, listing_id: listingId });
    return true;
  }
}

export async function getFavorites(userId: string): Promise<string[]> {
  if (!isSupabaseConfigured) return [];

  const { data, error } = await supabase
    .from("favorites")
    .select("listing_id")
    .eq("user_id", userId);

  if (error) return [];
  return data.map((f) => f.listing_id);
}

export async function isFavorited(userId: string, listingId: string): Promise<boolean> {
  if (!isSupabaseConfigured) return false;

  const { data } = await supabase
    .from("favorites")
    .select("id")
    .eq("user_id", userId)
    .eq("listing_id", listingId)
    .single();

  return !!data;
}
