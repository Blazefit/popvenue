"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import AuthGuard from "@/components/auth/AuthGuard";

type BookingTab = "pending" | "upcoming" | "past";

function BookingsContent() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<BookingTab>("pending");

  const tabs: { key: BookingTab; label: string }[] = [
    { key: "pending", label: "Pending" },
    { key: "upcoming", label: "Upcoming" },
    { key: "past", label: "Past" },
  ];

  const emptyMessages: Record<BookingTab, { title: string; description: string }> = {
    pending: {
      title: "No pending bookings",
      description: "When renters request to book your spaces, their requests will appear here for your review.",
    },
    upcoming: {
      title: "No upcoming bookings",
      description: "Your confirmed upcoming bookings will be listed here with event details and renter information.",
    },
    past: {
      title: "No past bookings",
      description: "Your booking history will appear here after events are completed.",
    },
  };

  const emptyIcons: Record<BookingTab, React.ReactNode> = {
    pending: (
      <svg className="w-8 h-8 text-gold-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    upcoming: (
      <svg className="w-8 h-8 text-gold-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    past: (
      <svg className="w-8 h-8 text-gold-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-gold-muted font-sans mb-3">
          <Link href="/dashboard/" className="hover:text-navy transition-colors">
            Dashboard
          </Link>
          <span>/</span>
          <span className="text-navy">Bookings</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-normal text-navy tracking-wide">Bookings</h1>
        <p className="text-sm text-gold-muted font-sans mt-1">
          Review and manage booking requests for your spaces.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-8 border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-5 py-3 text-sm font-sans font-medium transition-colors border-b-2 -mb-px ${
              activeTab === tab.key
                ? "border-navy text-navy"
                : "border-transparent text-gold-muted hover:text-navy hover:border-gray-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Empty State */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
        <div className="w-16 h-16 rounded-full bg-cream flex items-center justify-center mx-auto mb-4">
          {emptyIcons[activeTab]}
        </div>
        <p className="text-sm text-navy font-sans font-medium mb-1">
          {emptyMessages[activeTab].title}
        </p>
        <p className="text-xs text-gold-muted font-sans max-w-md mx-auto">
          {emptyMessages[activeTab].description}
        </p>
      </div>

      {/* Placeholder Booking Card Preview */}
      <div className="mt-8">
        <h3 className="text-xs text-gold-muted font-sans uppercase tracking-wider mb-3">
          Sample booking card format
        </h3>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 border-dashed p-5 opacity-60">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-lg bg-cream flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-gold-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-navy">Event Name</h4>
                <p className="text-xs text-gold-muted font-sans mt-0.5">
                  Mar 15, 2026 &middot; 4:00 PM - 10:00 PM
                </p>
                <p className="text-xs text-gold-muted font-sans mt-0.5">
                  Renter: Jane Doe
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 sm:flex-col sm:items-end">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-50 text-yellow-700 border border-yellow-200">
                Pending
              </span>
              <span className="text-sm font-semibold text-navy font-sans">$2,400</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookingsPage() {
  return (
    <AuthGuard>
      <BookingsContent />
    </AuthGuard>
  );
}
