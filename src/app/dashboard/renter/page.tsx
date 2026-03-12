"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import AuthGuard from "@/components/auth/AuthGuard";

function RenterDashboardContent() {
  const { user, profile } = useAuth();

  const sections = [
    {
      title: "Upcoming Bookings",
      emptyTitle: "No upcoming bookings",
      emptyDescription:
        "When you book a space, your upcoming events will appear here with all the details you need.",
      icon: (
        <svg className="w-8 h-8 text-gold-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      title: "Past Bookings",
      emptyTitle: "No past bookings",
      emptyDescription:
        "Your completed bookings and event history will be listed here. Leave reviews to help other renters.",
      icon: (
        <svg className="w-8 h-8 text-gold-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: "Saved Spaces",
      emptyTitle: "No saved spaces",
      emptyDescription:
        "Save your favorite venues for quick access later. Tap the heart icon on any listing to add it here.",
      icon: (
        <svg className="w-8 h-8 text-gold-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-normal text-navy tracking-wide">
            My Bookings
          </h1>
          <p className="text-sm text-gold-muted font-sans mt-1">
            {profile?.full_name
              ? `Hi ${profile.full_name.split(" ")[0]}, manage your venue bookings and saved spaces.`
              : "Manage your venue bookings and saved spaces."}
          </p>
        </div>
        <Link
          href="/search/"
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-navy text-gold font-sans text-sm font-semibold rounded tracking-wider hover:bg-navy-light transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          Browse Spaces
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Upcoming", value: "0" },
          { label: "Completed", value: "0" },
          { label: "Saved", value: "0" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center"
          >
            <div className="text-2xl font-semibold text-navy">{stat.value}</div>
            <div className="text-xs text-gold-muted font-sans mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Sections */}
      <div className="space-y-6">
        {sections.map((section) => (
          <div
            key={section.title}
            className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-normal text-navy tracking-wide">{section.title}</h2>
              {section.title === "Upcoming Bookings" && (
                <span className="text-xs text-gold-muted font-sans">0 events</span>
              )}
            </div>

            <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
              <div className="w-14 h-14 rounded-full bg-cream flex items-center justify-center mb-4">
                {section.icon}
              </div>
              <p className="text-sm text-navy font-sans font-medium mb-1">{section.emptyTitle}</p>
              <p className="text-xs text-gold-muted font-sans max-w-sm leading-relaxed">
                {section.emptyDescription}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="mt-8 bg-navy-gradient rounded-xl p-8 text-center">
        <h3 className="text-xl font-normal text-gold tracking-wide mb-3">
          Ready to find your perfect venue?
        </h3>
        <p className="text-sm text-gold-muted font-sans max-w-md mx-auto mb-6">
          Browse our curated collection of luxury homes, retail spaces, galleries, and unique venues across Naples.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/search/"
            className="px-8 py-3 bg-gold text-navy font-sans text-sm font-semibold rounded tracking-wider hover:bg-gold-dark transition-colors"
          >
            BROWSE ALL SPACES
          </Link>
          <Link
            href="/how-it-works/"
            className="px-8 py-3 border border-gold text-gold font-sans text-sm rounded tracking-wider hover:bg-gold/10 transition-colors"
          >
            HOW IT WORKS
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function RenterDashboardPage() {
  return (
    <AuthGuard>
      <RenterDashboardContent />
    </AuthGuard>
  );
}
