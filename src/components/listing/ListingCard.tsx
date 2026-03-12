"use client";

import Link from "next/link";
import { Listing } from "@/types";
import { formatCents, getSpaceTypeLabel, getSpaceTypeEmoji } from "@/lib/utils";

export default function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link href={`/listing/?id=${listing.id}`}>
      <div className="bg-white rounded-xl overflow-hidden shadow-sm card-hover cursor-pointer border border-gray-50">
        {/* Image */}
        <div className="h-44 bg-navy-gradient flex items-center justify-center text-6xl relative">
          {listing.cover_photo_url ? (
            <img
              src={listing.cover_photo_url}
              alt={listing.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <span>{getSpaceTypeEmoji(listing.space_type)}</span>
          )}
          <span className="absolute top-3 right-3 bg-black/50 text-gold px-2.5 py-1 rounded text-[11px] backdrop-blur-sm">
            {getSpaceTypeLabel(listing.space_type)}
          </span>
          {listing.is_featured && (
            <span className="absolute top-3 left-3 bg-gold-dark text-white px-2 py-0.5 rounded text-[10px] font-semibold tracking-wide">
              FEATURED
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-[15px] font-semibold text-navy mb-1 truncate">{listing.title}</h3>
          <p className="text-xs text-gold-muted mb-3">
            {listing.neighborhood} &middot; Up to {listing.capacity} guests
          </p>
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold text-navy">
              {formatCents(listing.hourly_rate)}<span className="text-xs font-normal text-gray-400">/hr</span>
            </span>
            <div className="flex items-center gap-1.5">
              {listing.avg_rating && (
                <>
                  <span className="text-gold-dark text-sm">&#9733;</span>
                  <span className="text-xs text-gray-600">{listing.avg_rating}</span>
                  <span className="text-xs text-gray-400">({listing.review_count})</span>
                </>
              )}
              {!listing.avg_rating && (
                <span className="text-xs text-gray-400">New</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
