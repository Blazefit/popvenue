import { supabase, isSupabaseConfigured } from "./supabase";
import { Review } from "@/types";

export async function createReview(data: {
  booking_id: string;
  listing_id: string;
  reviewer_id: string;
  host_id: string;
  rating: number;
  title?: string;
  body?: string;
}): Promise<Review> {
  const { data: review, error } = await supabase
    .from("reviews")
    .insert(data)
    .select()
    .single();

  if (error) throw error;
  return review as Review;
}

export async function getListingReviews(listingId: string): Promise<Review[]> {
  if (!isSupabaseConfigured) return [];

  const { data, error } = await supabase
    .from("reviews")
    .select("*, reviewer:public_profiles!reviewer_id(*)")
    .eq("listing_id", listingId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data as Review[];
}

export async function respondToReview(reviewId: string, response: string): Promise<void> {
  await supabase
    .from("reviews")
    .update({
      host_response: response,
      host_responded_at: new Date().toISOString(),
    })
    .eq("id", reviewId);
}
