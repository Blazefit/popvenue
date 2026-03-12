"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import AuthGuard from "@/components/auth/AuthGuard";
import TurnoverNav from "@/components/dashboard/TurnoverNav";
import { getTurnoverTasks, updateTaskStatus } from "@/lib/turnover-tasks";
import { TurnoverTask, TurnoverTaskStatus } from "@/types";
import { formatDateShort, isToday, isPast } from "@/lib/utils";
import {
  getTaskTypeEmoji,
  getTaskStatusColor,
  getTaskStatusLabel,
} from "@/lib/turnover-constants";

const STATUS_OPTIONS: { value: TurnoverTaskStatus; label: string }[] = [
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In Progress" },
  { value: "done", label: "Done" },
  { value: "skipped", label: "Skipped" },
  { value: "issue", label: "Issue" },
];

function TasksContent() {
  const searchParams = useSearchParams();
  const turnoverFilter = searchParams?.get("turnover") ?? null;

  const [tasks, setTasks] = useState<TurnoverTask[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTurnoverTasks().then((data) => {
      setTasks(turnoverFilter ? data.filter((t) => t.turnover_id === turnoverFilter) : data);
      setLoading(false);
    });
  }, [turnoverFilter]);

  const handleStatusChange = async (taskId: string, newStatus: TurnoverTaskStatus) => {
    await updateTaskStatus(taskId, newStatus);
    const refreshed = await getTurnoverTasks();
    setTasks(turnoverFilter ? refreshed.filter((t) => t.turnover_id === turnoverFilter) : refreshed);
  };

  // Group tasks by due date
  const grouped = tasks.reduce<Record<string, TurnoverTask[]>>((acc, task) => {
    const key = task.due_date ?? "unscheduled";
    if (!acc[key]) acc[key] = [];
    acc[key].push(task);
    return acc;
  }, {});

  const dateKeys = Object.keys(grouped).sort();

  const pendingCount = tasks.filter((t) => t.status === "pending").length;
  const inProgressCount = tasks.filter((t) => t.status === "in_progress").length;
  const doneCount = tasks.filter((t) => t.status === "done" || t.status === "skipped").length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm text-gold-muted font-sans mb-3">
          <Link href="/dashboard/" className="hover:text-navy transition-colors">
            Dashboard
          </Link>
          <span>/</span>
          <Link href="/dashboard/turnovers/" className="hover:text-navy transition-colors">
            Turnovers
          </Link>
          <span>/</span>
          <span className="text-navy">Tasks</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-normal text-navy tracking-wide">
          Tasks
        </h1>
        <p className="text-sm text-gold-muted font-sans mt-1">
          Track and update turnover tasks across all properties.
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="text-2xl font-semibold text-gray-600">{pendingCount}</div>
          <div className="text-xs text-gold-muted font-sans mt-1">Pending</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="text-2xl font-semibold text-amber-600">{inProgressCount}</div>
          <div className="text-xs text-gold-muted font-sans mt-1">In Progress</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="text-2xl font-semibold text-green-600">{doneCount}</div>
          <div className="text-xs text-gold-muted font-sans mt-1">Completed</div>
        </div>
      </div>

      <TurnoverNav />

      {/* Tasks grouped by date */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-1/4 mb-4" />
              <div className="space-y-3">
                <div className="h-3 bg-gray-100 rounded w-3/4" />
                <div className="h-3 bg-gray-100 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : tasks.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-cream flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gold-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <p className="text-sm text-navy font-sans font-medium mb-1">No tasks found</p>
          <p className="text-xs text-gold-muted font-sans">
            Tasks are auto-generated when turnovers are created.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {dateKeys.map((dateKey) => (
            <div key={dateKey}>
              <h3 className="text-sm font-semibold text-navy mb-3 flex items-center gap-2">
                {dateKey === "unscheduled"
                  ? "Unscheduled"
                  : isToday(dateKey)
                  ? "Today"
                  : formatDateShort(dateKey)}
                {dateKey !== "unscheduled" && isToday(dateKey) && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-blue-100 text-blue-700">
                    NOW
                  </span>
                )}
                {dateKey !== "unscheduled" && isPast(dateKey) && !isToday(dateKey) && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-red-100 text-red-600">
                    OVERDUE
                  </span>
                )}
              </h3>
              <div className="space-y-2">
                {grouped[dateKey].map((task) => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    onStatusChange={handleStatusChange}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function TaskRow({
  task,
  onStatusChange,
}: {
  task: TurnoverTask;
  onStatusChange: (id: string, status: TurnoverTaskStatus) => void;
}) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 px-4 py-3 flex items-center gap-3">
      <span className="text-lg flex-shrink-0">{getTaskTypeEmoji(task.task_type)}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-navy truncate">{task.title}</span>
          <span
            className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${getTaskStatusColor(
              task.status
            )}`}
          >
            {getTaskStatusLabel(task.status)}
          </span>
        </div>
        <div className="flex flex-wrap gap-x-3 text-[11px] text-gold-muted font-sans mt-0.5">
          <span>{task.property?.name ?? "Unknown"}</span>
          {task.team_member && <span>{task.team_member.name}</span>}
          {task.notes && (
            <span className="italic text-gray-400 truncate max-w-[200px]">{task.notes}</span>
          )}
        </div>
      </div>
      <select
        value={task.status}
        onChange={(e) => onStatusChange(task.id, e.target.value as TurnoverTaskStatus)}
        className="text-xs font-sans border border-gray-200 rounded px-2 py-1.5 text-gray-600 bg-white hover:border-gold/40 transition-colors flex-shrink-0"
      >
        {STATUS_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function TasksPage() {
  return (
    <AuthGuard>
      <TasksContent />
    </AuthGuard>
  );
}
