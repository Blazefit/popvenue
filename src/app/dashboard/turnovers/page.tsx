"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AuthGuard from "@/components/auth/AuthGuard";
import TurnoverNav from "@/components/dashboard/TurnoverNav";
import { getTurnovers } from "@/lib/turnovers";
import { Turnover } from "@/types";
import { formatDateShort, isToday } from "@/lib/utils";
import {
  getTurnoverStatusColor,
  getTurnoverStatusLabel,
} from "@/lib/turnover-constants";

type FilterTab = "all" | "upcoming" | "in_progress" | "completed" | "issue";

function TurnoversContent() {
  const [turnovers, setTurnovers] = useState<Turnover[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  useEffect(() => {
    getTurnovers().then((data) => {
      setTurnovers(data);
      setLoading(false);
    });
  }, []);

  const tabs: { key: FilterTab; label: string }[] = [
    { key: "all", label: "All" },
    { key: "upcoming", label: "Upcoming" },
    { key: "in_progress", label: "In Progress" },
    { key: "completed", label: "Completed" },
    { key: "issue", label: "Issues" },
  ];

  const filtered =
    activeTab === "all"
      ? turnovers
      : turnovers.filter((t) => t.status === activeTab);

  const todayCount = turnovers.filter((t) => isToday(t.checkout_date)).length;
  const inProgressCount = turnovers.filter((t) => t.status === "in_progress").length;
  const issueCount = turnovers.filter((t) => t.status === "issue").length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm text-gold-muted font-sans mb-3">
          <Link href="/dashboard/" className="hover:text-navy transition-colors">
            Dashboard
          </Link>
          <span>/</span>
          <span className="text-navy">Turnovers</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-normal text-navy tracking-wide">
              Turnovers
            </h1>
            <p className="text-sm text-gold-muted font-sans mt-1">
              Manage guest turnovers across your rental properties.
            </p>
          </div>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="text-2xl font-semibold text-navy">{todayCount}</div>
          <div className="text-xs text-gold-muted font-sans mt-1">Today</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="text-2xl font-semibold text-amber-600">{inProgressCount}</div>
          <div className="text-xs text-gold-muted font-sans mt-1">In Progress</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="text-2xl font-semibold text-red-600">{issueCount}</div>
          <div className="text-xs text-gold-muted font-sans mt-1">Issues</div>
        </div>
      </div>

      <TurnoverNav />

      {/* Filter tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-1.5 text-xs font-sans font-medium rounded-full transition-colors ${
              activeTab === tab.key
                ? "bg-navy text-gold"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {tab.label}
            {tab.key !== "all" && (
              <span className="ml-1.5 opacity-70">
                {turnovers.filter((t) => t.status === tab.key).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Turnovers list */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-1/3 mb-3" />
              <div className="h-3 bg-gray-100 rounded w-1/2 mb-2" />
              <div className="h-3 bg-gray-100 rounded w-1/4" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-cream flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gold-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-sm text-navy font-sans font-medium mb-1">No turnovers found</p>
          <p className="text-xs text-gold-muted font-sans">
            Turnovers will appear here when created or synced via iCal.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((turnover) => (
            <TurnoverCard key={turnover.id} turnover={turnover} />
          ))}
        </div>
      )}
    </div>
  );
}

function TurnoverCard({ turnover }: { turnover: Turnover }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:border-gold/30 transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <h3 className="text-sm font-semibold text-navy">
              {turnover.property?.name ?? "Unknown Property"}
            </h3>
            <span
              className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-medium ${getTurnoverStatusColor(
                turnover.status
              )}`}
            >
              {getTurnoverStatusLabel(turnover.status)}
            </span>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gold-muted font-sans">
            <span>
              {isToday(turnover.checkout_date) ? "Today" : formatDateShort(turnover.checkout_date)}
              {turnover.checkin_date &&
                ` \u2192 ${isToday(turnover.checkin_date) ? "Today" : formatDateShort(turnover.checkin_date)}`}
            </span>
            {turnover.guest_name_out && (
              <span>Out: {turnover.guest_name_out}</span>
            )}
            {turnover.guest_name_in && (
              <span>In: {turnover.guest_name_in}</span>
            )}
          </div>
          {turnover.notes && (
            <p className="text-xs text-gray-500 font-sans mt-1.5 italic">
              {turnover.notes}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={`/dashboard/turnovers/tasks/?turnover=${turnover.id}`}
            className="px-3 py-1.5 text-xs font-sans font-medium text-navy bg-cream rounded hover:bg-gold/20 transition-colors"
          >
            View Tasks
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function TurnoversPage() {
  return (
    <AuthGuard>
      <TurnoversContent />
    </AuthGuard>
  );
}
