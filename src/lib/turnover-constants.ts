import { TurnoverTaskType, TurnoverTaskStatus, TurnoverStatus, TeamRole, PropertyType, PoolType, LockType } from "@/types";

export const TASK_TYPES: { value: TurnoverTaskType; label: string; emoji: string }[] = [
  { value: "clean", label: "Deep Clean", emoji: "🧹" },
  { value: "inspect", label: "Inspection", emoji: "🔍" },
  { value: "pool", label: "Pool Service", emoji: "🏊" },
  { value: "restock", label: "Restock", emoji: "📦" },
  { value: "prep", label: "Guest Prep", emoji: "🔑" },
];

export const TEAM_ROLES: { value: TeamRole; label: string; emoji: string }[] = [
  { value: "cleaner", label: "Cleaner", emoji: "🧹" },
  { value: "pool_tech", label: "Pool Tech", emoji: "🏊" },
  { value: "handyman", label: "Handyman", emoji: "🔧" },
  { value: "inspector", label: "Inspector", emoji: "🔍" },
];

export const PROPERTY_TYPES: { value: PropertyType; label: string }[] = [
  { value: "condo", label: "Condo" },
  { value: "house", label: "House" },
  { value: "villa", label: "Villa" },
];

export const POOL_TYPES: { value: PoolType; label: string }[] = [
  { value: "none", label: "None" },
  { value: "community", label: "Community" },
  { value: "private", label: "Private" },
];

export const LOCK_TYPES: { value: LockType; label: string }[] = [
  { value: "smart_lock", label: "Smart Lock" },
  { value: "lockbox", label: "Lockbox" },
  { value: "key", label: "Key" },
];

export function getTaskTypeLabel(type: TurnoverTaskType): string {
  return TASK_TYPES.find((t) => t.value === type)?.label ?? type;
}

export function getTaskTypeEmoji(type: TurnoverTaskType): string {
  return TASK_TYPES.find((t) => t.value === type)?.emoji ?? "📋";
}

export function getTeamRoleLabel(role: TeamRole): string {
  return TEAM_ROLES.find((r) => r.value === role)?.label ?? role;
}

export function getTeamRoleEmoji(role: TeamRole): string {
  return TEAM_ROLES.find((r) => r.value === role)?.emoji ?? "👤";
}

export function getTurnoverStatusColor(status: TurnoverStatus): string {
  switch (status) {
    case "upcoming": return "bg-blue-100 text-blue-700";
    case "in_progress": return "bg-amber-100 text-amber-700";
    case "completed": return "bg-green-100 text-green-700";
    case "issue": return "bg-red-100 text-red-700";
  }
}

export function getTurnoverStatusLabel(status: TurnoverStatus): string {
  switch (status) {
    case "upcoming": return "Upcoming";
    case "in_progress": return "In Progress";
    case "completed": return "Completed";
    case "issue": return "Issue";
  }
}

export function getTaskStatusColor(status: TurnoverTaskStatus): string {
  switch (status) {
    case "pending": return "bg-gray-100 text-gray-600";
    case "in_progress": return "bg-amber-100 text-amber-700";
    case "done": return "bg-green-100 text-green-700";
    case "skipped": return "bg-gray-100 text-gray-400";
    case "issue": return "bg-red-100 text-red-700";
  }
}

export function getTaskStatusLabel(status: TurnoverTaskStatus): string {
  switch (status) {
    case "pending": return "Pending";
    case "in_progress": return "In Progress";
    case "done": return "Done";
    case "skipped": return "Skipped";
    case "issue": return "Issue";
  }
}
