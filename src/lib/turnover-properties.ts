import { supabase, isSupabaseConfigured } from "./supabase";
import { RentalProperty } from "@/types";
import { demoTurnoverData } from "./sample-turnover-data";

export async function getProperties(): Promise<RentalProperty[]> {
  if (!isSupabaseConfigured) return demoTurnoverData.getProperties();

  const { data, error } = await supabase
    .from("rental_properties")
    .select("*")
    .order("name");

  if (error) throw error;
  return data as RentalProperty[];
}

export async function getProperty(id: string): Promise<RentalProperty | null> {
  if (!isSupabaseConfigured) return demoTurnoverData.getProperty(id);

  const { data, error } = await supabase
    .from("rental_properties")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return data as RentalProperty;
}

export async function createProperty(
  property: Omit<RentalProperty, "id" | "created_at" | "updated_at" | "active">
): Promise<RentalProperty> {
  if (!isSupabaseConfigured) return demoTurnoverData.insertProperty(property);

  const { data, error } = await supabase
    .from("rental_properties")
    .insert(property)
    .select()
    .single();

  if (error) throw error;
  return data as RentalProperty;
}

export async function updateProperty(
  id: string,
  updates: Partial<RentalProperty>
): Promise<RentalProperty | null> {
  if (!isSupabaseConfigured) return demoTurnoverData.updateProperty(id, updates);

  const { data, error } = await supabase
    .from("rental_properties")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data as RentalProperty;
}

export async function deleteProperty(id: string): Promise<void> {
  if (!isSupabaseConfigured) {
    demoTurnoverData.deleteProperty(id);
    return;
  }

  const { error } = await supabase
    .from("rental_properties")
    .delete()
    .eq("id", id);

  if (error) throw error;
}
