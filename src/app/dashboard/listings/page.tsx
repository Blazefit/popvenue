"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import AuthGuard from "@/components/auth/AuthGuard";
import { getHostListings } from "@/lib/listings";
import { formatCents, getSpaceTypeLabel } from "@/lib/utils";
import { Listing } from "@/types";
import { SAMPLE_LISTINGS } from "@/lib/sample-data";

function MyListingsContent() {
  const { user } = useAuth();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "active" | "paused" | "draft" | "archived">("all");

  useEffect(() => {
    if (user) {
      getHostListings(user.id)
        .then(setListings)
        .catch(() => setListings(SAMPLE_LISTINGS))
        .finally(() => setLoading(false));
    }
  }, [user]);

  const filteredListings =
    filter === "all" ? listings : listings.filter((l) => l.status === filter);

  const statusBadge = (status: string) => {
    const styles: Record<string, string> = {
      active: "bg-green-50 text-green-700 border-green-200",
      paused: "bg-yellow-50 text-yellow-700 border-yellow-200",
      draft: "bg-gray-100 text-gray-600 border-gray-200",
      archived: "bg-red-50 text-red-700 border-red-200",
    };
    return (
      <span
        className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium border ${
          styles[status] || styles.draft
        }`}
      >
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-normal text-navy tracking-wide">My Listings</h1>
          <p className="text-sm text-gold-muted font-sans mt-1">
            Manage your event spaces and venues.
          </p>
        </div>
        <Link
          href="/list-your-space/"
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-navy text-gold font-sans text-sm font-semibold rounded tracking-wider hover:bg-navy-light transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add New Listing
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-1 mb-6 bg-white rounded-lg p-1 shadow-sm border border-gray-100 w-fit">
        {(["all", "active", "paused", "draft", "archived"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 text-sm font-sans rounded transition-colors ${
              filter === tab
                ? "bg-navy text-gold"
                : "text-charcoal hover:bg-cream"
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
            {tab === "all" && !loading && (
              <span className="ml-1.5 text-xs opacity-70">({listings.length})</span>
            )}
          </button>
        ))}
      </div>

      {/* Listings Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm animate-pulse">
              <div className="h-40 bg-gray-200" />
              <div className="p-5 space-y-3">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-3 bg-gray-100 rounded w-1/2" />
                <div className="h-5 bg-gray-200 rounded w-1/4" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredListings.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-cream flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gold-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1" />
            </svg>
          </div>
          <p className="text-sm text-navy font-sans font-medium mb-1">
            {filter === "all" ? "No listings yet" : `No ${filter} listings`}
          </p>
          <p className="text-xs text-gold-muted font-sans mb-4">
            {filter === "all"
              ? "Get started by creating your first listing."
              : "Try selecting a different filter."}
          </p>
          {filter === "all" && (
            <Link
              href="/list-your-space/"
              className="inline-flex items-center gap-2 px-5 py-2 bg-navy text-gold text-sm font-sans rounded hover:bg-navy-light transition-colors"
            >
              Create Your First Listing
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map((listing) => (
            <div
              key={listing.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:border-gold/30 transition-all hover:shadow-md"
            >
              {/* Cover Image */}
              <div className="h-40 bg-navy-gradient relative">
                {listing.cover_photo_url ? (
                  <img
                    src={listing.cover_photo_url}
                    alt={listing.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <svg className="w-12 h-12 text-gold/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                )}
                <div className="absolute top-3 left-3">{statusBadge(listing.status)}</div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-sm font-semibold text-navy leading-tight">{listing.title}</h3>
                </div>
                <p className="text-xs text-gold-muted font-sans mb-3">
                  {getSpaceTypeLabel(listing.space_type)}
                  {listing.neighborhood && ` \u00B7 ${listing.neighborhood}`}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-semibold text-navy">
                    {formatCents(listing.hourly_rate)}
                    <span className="text-xs text-gold-muted font-normal">/hr</span>
                  </span>
                  <div className="flex items-center gap-3 text-xs text-gold-muted font-sans">
                    <span className="flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      {listing.view_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {listing.booking_count}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Link
                    href={`/listing/${listing.id}/`}
                    className="flex-1 text-center px-3 py-2 text-xs font-sans font-medium text-navy bg-cream rounded hover:bg-gold/20 transition-colors"
                  >
                    View
                  </Link>
                  <button className="flex-1 px-3 py-2 text-xs font-sans font-medium text-navy bg-cream rounded hover:bg-gold/20 transition-colors">
                    Edit
                  </button>
                  <button className="px-3 py-2 text-xs font-sans font-medium text-gold-muted bg-cream rounded hover:bg-yellow-50 hover:text-yellow-700 transition-colors">
                    {listing.status === "paused" ? "Resume" : "Pause"}
                  </button>
                  <button className="px-3 py-2 text-xs font-sans font-medium text-gold-muted bg-cream rounded hover:bg-red-50 hover:text-red-600 transition-colors">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function MyListingsPage() {
  return (
    <AuthGuard>
      <MyListingsContent />
    </AuthGuard>
  );
}
