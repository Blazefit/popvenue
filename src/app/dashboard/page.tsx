"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import AuthGuard from "@/components/auth/AuthGuard";
import { getHostListings } from "@/lib/listings";
import { formatCents } from "@/lib/utils";
import { Listing } from "@/types";
import { SAMPLE_LISTINGS } from "@/lib/sample-data";

function DashboardContent() {
  const { user, profile } = useAuth();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      getHostListings(user.id)
        .then(setListings)
        .catch(() => setListings(SAMPLE_LISTINGS))
        .finally(() => setLoading(false));
    }
  }, [user]);

  const activeListings = listings.filter((l) => l.status === "active");
  const totalViews = listings.reduce((sum, l) => sum + l.view_count, 0);

  const stats = [
    {
      label: "Active Listings",
      value: activeListings.length.toString(),
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1" />
        </svg>
      ),
    },
    {
      label: "Pending Bookings",
      value: "0",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      label: "Total Earnings",
      value: "$0",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      label: "Avg Rating",
      value: listings.length > 0 && listings.some((l) => l.avg_rating !== null)
        ? (listings.filter((l) => l.avg_rating !== null).reduce((sum, l) => sum + (l.avg_rating || 0), 0) / listings.filter((l) => l.avg_rating !== null).length).toFixed(1)
        : "N/A",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      ),
    },
  ];

  const quickActions = [
    { label: "Add New Listing", href: "/list-your-space/", icon: "+" },
    { label: "Turnovers", href: "/dashboard/turnovers/", icon: "\u{1F504}" },
    { label: "View Messages", href: "/dashboard/messages/", icon: "\u2709" },
    { label: "View Earnings", href: "/dashboard/earnings/", icon: "$" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-normal text-navy tracking-wide">
          Welcome back{profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}
        </h1>
        <p className="text-sm text-gold-muted font-sans mt-1">
          Manage your listings, bookings, and earnings from your host dashboard.
        </p>
      </div>

      {/* Stats Cards */}
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white rounded-xl p-5 shadow-sm animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-3" />
              <div className="h-7 bg-gray-200 rounded w-1/3" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:border-gold/30 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-gold-muted font-sans uppercase tracking-wider">
                  {stat.label}
                </span>
                <span className="text-gold-dark">{stat.icon}</span>
              </div>
              <div className="text-2xl font-semibold text-navy">{stat.value}</div>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Booking Requests */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-normal text-navy tracking-wide">Recent Booking Requests</h2>
            <Link
              href="/dashboard/bookings/"
              className="text-xs text-gold-dark hover:text-navy transition-colors font-sans"
            >
              View all &rarr;
            </Link>
          </div>

          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-cream flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-gold-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-sm text-navy font-sans font-medium mb-1">No pending requests</p>
            <p className="text-xs text-gold-muted font-sans">
              Booking requests from renters will appear here.
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-normal text-navy tracking-wide mb-5">Quick Actions</h2>
          <div className="space-y-3">
            {quickActions.map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className="flex items-center gap-3 px-4 py-3 rounded-lg bg-cream hover:bg-gold/10 transition-colors group"
              >
                <span className="w-8 h-8 rounded-full bg-navy flex items-center justify-center text-gold text-sm group-hover:bg-navy-light transition-colors">
                  {action.icon}
                </span>
                <span className="text-sm text-navy font-sans font-medium">{action.label}</span>
              </Link>
            ))}
          </div>

          {/* Navigation Links */}
          <div className="mt-6 pt-5 border-t border-gray-100">
            <h3 className="text-xs text-gold-muted font-sans uppercase tracking-wider mb-3">
              Dashboard
            </h3>
            <nav className="space-y-1">
              {[
                { label: "My Listings", href: "/dashboard/listings/" },
                { label: "Bookings", href: "/dashboard/bookings/" },
                { label: "Turnovers", href: "/dashboard/turnovers/" },
                { label: "Messages", href: "/dashboard/messages/" },
                { label: "Earnings", href: "/dashboard/earnings/" },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="block px-3 py-2 text-sm text-charcoal hover:bg-cream rounded transition-colors font-sans"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Listings Summary */}
      {!loading && listings.length > 0 && (
        <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-normal text-navy tracking-wide">Your Listings</h2>
            <Link
              href="/dashboard/listings/"
              className="text-xs text-gold-dark hover:text-navy transition-colors font-sans"
            >
              Manage all &rarr;
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm font-sans">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-2 px-3 text-xs text-gold-muted uppercase tracking-wider font-medium">Title</th>
                  <th className="text-left py-2 px-3 text-xs text-gold-muted uppercase tracking-wider font-medium">Status</th>
                  <th className="text-left py-2 px-3 text-xs text-gold-muted uppercase tracking-wider font-medium">Rate</th>
                  <th className="text-left py-2 px-3 text-xs text-gold-muted uppercase tracking-wider font-medium">Views</th>
                  <th className="text-left py-2 px-3 text-xs text-gold-muted uppercase tracking-wider font-medium">Bookings</th>
                </tr>
              </thead>
              <tbody>
                {listings.slice(0, 5).map((listing) => (
                  <tr key={listing.id} className="border-b border-gray-50 hover:bg-cream/50 transition-colors">
                    <td className="py-3 px-3 text-navy font-medium">{listing.title}</td>
                    <td className="py-3 px-3">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                          listing.status === "active"
                            ? "bg-green-50 text-green-700"
                            : listing.status === "paused"
                            ? "bg-yellow-50 text-yellow-700"
                            : listing.status === "draft"
                            ? "bg-gray-100 text-gray-600"
                            : "bg-red-50 text-red-700"
                        }`}
                      >
                        {listing.status.charAt(0).toUpperCase() + listing.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-charcoal">{formatCents(listing.hourly_rate)}/hr</td>
                    <td className="py-3 px-3 text-charcoal">{listing.view_count}</td>
                    <td className="py-3 px-3 text-charcoal">{listing.booking_count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <AuthGuard>
      <DashboardContent />
    </AuthGuard>
  );
}
