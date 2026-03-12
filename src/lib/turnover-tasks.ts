import { supabase, isSupabaseConfigured } from "./supabase";
import { TurnoverTask, TurnoverTaskStatus, TaskChecklistItem } from "@/types";
import { demoTurnoverData } from "./sample-turnover-data";

export async function getTurnoverTasks(): Promise<TurnoverTask[]> {
  if (!isSupabaseConfigured) return demoTurnoverData.getTasks();

  const { data, error } = await supabase
    .from("turnover_tasks")
    .select(
      "*, property:rental_properties!property_id(*), team_member:team_members!assigned_to(*), turnover:turnovers!turnover_id(*)"
    )
    .order("due_date")
    .order("sort_order");

  if (error) throw error;
  return data as TurnoverTask[];
}

export async function getTasksForTurnover(turnoverId: string): Promise<TurnoverTask[]> {
  if (!isSupabaseConfigured) {
    return demoTurnoverData.getTasks().filter((t) => t.turnover_id === turnoverId);
  }

  const { data, error } = await supabase
    .from("turnover_tasks")
    .select(
      "*, property:rental_properties!property_id(*), team_member:team_members!assigned_to(*), turnover:turnovers!turnover_id(*)"
    )
    .eq("turnover_id", turnoverId)
    .order("sort_order");

  if (error) throw error;
  return data as TurnoverTask[];
}

export async function updateTurnoverTask(
  id: string,
  updates: Partial<TurnoverTask>
): Promise<TurnoverTask | null> {
  if (!isSupabaseConfigured) return demoTurnoverData.updateTask(id, updates);

  const { data, error } = await supabase
    .from("turnover_tasks")
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
      ...(updates.status === "done" ? { completed_at: new Date().toISOString() } : {}),
    })
    .eq("id", id)
    .select(
      "*, property:rental_properties!property_id(*), team_member:team_members!assigned_to(*), turnover:turnovers!turnover_id(*)"
    )
    .single();

  if (error) throw error;
  return data as TurnoverTask;
}

export async function updateTaskStatus(
  id: string,
  status: TurnoverTaskStatus
): Promise<TurnoverTask | null> {
  return updateTurnoverTask(id, {
    status,
    ...(status === "done" ? { completed_at: new Date().toISOString() } : { completed_at: null }),
  });
}

// ── Task Checklist Items ─────────────────────────────────────

export async function getTaskChecklistItems(taskId: string): Promise<TaskChecklistItem[]> {
  if (!isSupabaseConfigured) return demoTurnoverData.getTaskChecklistItems(taskId);

  const { data, error } = await supabase
    .from("task_checklist_items")
    .select("*")
    .eq("task_id", taskId)
    .order("sort_order");

  if (error) throw error;
  return data as TaskChecklistItem[];
}

export async function updateChecklistItem(
  id: string,
  updates: Partial<TaskChecklistItem>
): Promise<TaskChecklistItem | null> {
  if (!isSupabaseConfigured) return demoTurnoverData.updateChecklistItem(id, updates);

  const { data, error } = await supabase
    .from("task_checklist_items")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data as TaskChecklistItem;
}

export async function toggleChecklistItem(id: string, checked: boolean): Promise<TaskChecklistItem | null> {
  return updateChecklistItem(id, {
    checked,
    checked_at: checked ? new Date().toISOString() : null,
  });
}
