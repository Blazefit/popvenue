import { isSupabaseConfigured } from "./supabase";
import { ChecklistTemplate } from "@/types";
import { demoTurnoverData } from "./sample-turnover-data";

export async function getChecklistTemplates(): Promise<ChecklistTemplate[]> {
  if (!isSupabaseConfigured) return demoTurnoverData.getTemplates();

  // Supabase implementation would go here
  return [];
}
