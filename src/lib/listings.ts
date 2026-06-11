import { supabase, isSupabaseConfigured } from "./supabase";
import { Listing, SpaceType } from "@/types";
import { SAMPLE_LISTINGS } from "./sample-data";

export interface ListingFilters {
  spaceTypes?: SpaceType[];
  minPrice?: number;
  maxPrice?: number;
  minCapacity?: number;
  maxCapacity?: number;
  neighborhoods?: string[];
  search?: string;
  sortBy?: "price_asc" | "price_desc" | "newest" | "rating";
}

export async function getListings(filters?: ListingFilters): Promise<Listing[]> {
  if (!isSupabaseConfigured) return filterSampleListings(filters);

  let query = supabase
    .from("listings")
    .select("*, host:public_profiles!host_id(*)")
    .eq("status", "active");

  if (filters?.spaceTypes?.length) {
    query = query.in("space_type", filters.spaceTypes);
  }
  if (filters?.minPrice !== undefined) {
    query = query.gte("hourly_rate", filters.minPrice);
  }
  if (filters?.maxPrice !== undefined) {
    query = query.lte("hourly_rate", filters.maxPrice);
  }
  if (filters?.minCapacity !== undefined) {
    query = query.gte("capacity", filters.minCapacity);
  }
  if (filters?.maxCapacity !== undefined) {
    query = query.lte("capacity", filters.maxCapacity);
  }
  if (filters?.neighborhoods?.length) {
    query = query.in("neighborhood", filters.neighborhoods);
  }
  if (filters?.search) {
    query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%,neighborhood.ilike.%${filters.search}%`);
  }

  switch (filters?.sortBy) {
    case "price_asc":
      query = query.order("hourly_rate", { ascending: true });
      break;
    case "price_desc":
      query = query.order("hourly_rate", { ascending: false });
      break;
    case "rating":
      query = query.order("avg_rating", { ascending: false, nullsFirst: false });
      break;
    default:
      query = query.order("created_at", { ascending: false });
  }

  const { data, error } = await query;
  if (error) throw error;
  return data as Listing[];
}

export async function getListing(id: string): Promise<Listing | null> {
  if (!isSupabaseConfigured) {
    return SAMPLE_LISTINGS.find((l) => l.id === id) ?? null;
  }

  const { data, error } = await supabase
    .from("listings")
    .select("*, host:public_profiles!host_id(*)")
    .eq("id", id)
    .single();

  if (error) return null;
  return data as Listing;
}

export async function getFeaturedListings(): Promise<Listing[]> {
  if (!isSupabaseConfigured) return SAMPLE_LISTINGS.slice(0, 6);

  const { data, error } = await supabase
    .from("listings")
    .select("*, host:public_profiles!host_id(*)")
    .eq("status", "active")
    .order("booking_count", { ascending: false })
    .limit(6);

  if (error) throw error;
  return data as Listing[];
}

export async function getHostListings(hostId: string): Promise<Listing[]> {
  if (!isSupabaseConfigured) return SAMPLE_LISTINGS;

  const { data, error } = await supabase
    .from("listings")
    .select("*")
    .eq("host_id", hostId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data as Listing[];
}

export async function createListing(listing: Partial<Listing>): Promise<Listing> {
  const { data, error } = await supabase
    .from("listings")
    .insert(listing)
    .select()
    .single();

  if (error) throw error;
  return data as Listing;
}

export async function updateListing(id: string, updates: Partial<Listing>): Promise<Listing> {
  const { data, error } = await supabase
    .from("listings")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data as Listing;
}

export async function uploadListingPhoto(listingId: string, file: File): Promise<string> {
  const ext = file.name.split(".").pop();
  const path = `${listingId}/${Date.now()}.${ext}`;

  const { error } = await supabase.storage
    .from("listing-photos")
    .upload(path, file);

  if (error) throw error;

  const { data: { publicUrl } } = supabase.storage
    .from("listing-photos")
    .getPublicUrl(path);

  return publicUrl;
}

function filterSampleListings(filters?: ListingFilters): Listing[] {
  let results = [...SAMPLE_LISTINGS];

  if (filters?.spaceTypes?.length) {
    results = results.filter((l) => filters.spaceTypes!.includes(l.space_type));
  }
  if (filters?.minPrice !== undefined) {
    results = results.filter((l) => l.hourly_rate >= filters.minPrice!);
  }
  if (filters?.maxPrice !== undefined) {
    results = results.filter((l) => l.hourly_rate <= filters.maxPrice!);
  }
  if (filters?.minCapacity !== undefined) {
    results = results.filter((l) => l.capacity >= filters.minCapacity!);
  }
  if (filters?.neighborhoods?.length) {
    results = results.filter((l) => l.neighborhood && filters.neighborhoods!.includes(l.neighborhood));
  }
  if (filters?.search) {
    const q = filters.search.toLowerCase();
    results = results.filter((l) =>
      l.title.toLowerCase().includes(q) ||
      l.neighborhood?.toLowerCase().includes(q) ||
      l.description?.toLowerCase().includes(q)
    );
  }

  switch (filters?.sortBy) {
    case "price_asc":
      results.sort((a, b) => a.hourly_rate - b.hourly_rate);
      break;
    case "price_desc":
      results.sort((a, b) => b.hourly_rate - a.hourly_rate);
      break;
  }

  return results;
}
