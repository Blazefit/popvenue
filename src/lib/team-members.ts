import { supabase, isSupabaseConfigured } from "./supabase";
import { TeamMember } from "@/types";
import { demoTurnoverData } from "./sample-turnover-data";

export async function getTeamMembers(): Promise<TeamMember[]> {
  if (!isSupabaseConfigured) return demoTurnoverData.getTeamMembers();

  const { data, error } = await supabase
    .from("team_members")
    .select("*")
    .order("name");

  if (error) throw error;
  return data as TeamMember[];
}

export async function getActiveTeamMembers(): Promise<TeamMember[]> {
  if (!isSupabaseConfigured) return demoTurnoverData.getActiveTeamMembers();

  const { data, error } = await supabase
    .from("team_members")
    .select("*")
    .eq("active", true)
    .order("name");

  if (error) throw error;
  return data as TeamMember[];
}

export async function createTeamMember(
  member: Omit<TeamMember, "id" | "created_at" | "active">
): Promise<TeamMember> {
  if (!isSupabaseConfigured) return demoTurnoverData.insertTeamMember(member);

  const { data, error } = await supabase
    .from("team_members")
    .insert(member)
    .select()
    .single();

  if (error) throw error;
  return data as TeamMember;
}

export async function updateTeamMember(
  id: string,
  updates: Partial<TeamMember>
): Promise<TeamMember | null> {
  if (!isSupabaseConfigured) return demoTurnoverData.updateTeamMember(id, updates);

  const { data, error } = await supabase
    .from("team_members")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data as TeamMember;
}

export async function deleteTeamMember(id: string): Promise<void> {
  if (!isSupabaseConfigured) {
    demoTurnoverData.deleteTeamMember(id);
    return;
  }

  const { error } = await supabase
    .from("team_members")
    .delete()
    .eq("id", id);

  if (error) throw error;
}
