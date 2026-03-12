"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { getListing } from "@/lib/listings";
import { Listing } from "@/types";
import { formatCents, getSpaceTypeLabel, getSpaceTypeEmoji, formatDate } from "@/lib/utils";
import { SERVICE_FEE_PERCENT } from "@/lib/constants";
import { useAuth } from "@/contexts/AuthContext";

function ListingContent() {
  const searchParams = useSearchParams();
  const listingId = searchParams?.get("id") ?? null;
  const { user } = useAuth();
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [hours, setHours] = useState(4);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingDate, setBookingDate] = useState("");
  const [startTime, setStartTime] = useState("10:00");
  const [eventType, setEventType] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [eventDescription, setEventDescription] = useState("");

  useEffect(() => {
    if (listingId) {
      getListing(listingId).then((data) => {
        setListing(data);
        if (data) setHours(data.min_hours);
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, [listingId]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-navy border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-center px-4">
        <div>
          <h2 className="text-2xl text-navy mb-2">Listing not found</h2>
          <Link href="/search/" className="text-sm text-gold-dark hover:underline font-sans">Browse all spaces</Link>
        </div>
      </div>
    );
  }

  const subtotal = listing.hourly_rate * hours;
  const serviceFee = Math.round(subtotal * SERVICE_FEE_PERCENT);
  const total = subtotal + serviceFee + listing.cleaning_fee;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <div className="mb-6 flex items-center gap-2 text-sm font-sans text-gold-muted">
        <Link href="/search/" className="hover:text-navy transition-colors">&larr; Back to search</Link>
        <span>&middot;</span>
        <span>{getSpaceTypeLabel(listing.space_type)}</span>
        <span>&middot;</span>
        <span>{listing.neighborhood}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2">
          {/* Photo / placeholder */}
          <div className="bg-navy-gradient rounded-xl h-72 md:h-96 flex items-center justify-center text-8xl mb-6 overflow-hidden">
            {listing.cover_photo_url ? (
              <img src={listing.cover_photo_url} alt={listing.title} className="w-full h-full object-cover" />
            ) : (
              <span>{getSpaceTypeEmoji(listing.space_type)}</span>
            )}
          </div>

          {/* Title section */}
          <div className="mb-6">
            <div className="flex items-start justify-between flex-wrap gap-2">
              <div>
                <h1 className="text-2xl md:text-3xl font-normal text-navy tracking-wide">{listing.title}</h1>
                <p className="text-sm text-gold-muted mt-1">{listing.neighborhood}, Naples FL &middot; {getSpaceTypeLabel(listing.space_type)}</p>
              </div>
              {listing.avg_rating && (
                <div className="flex items-center gap-1 bg-cream px-3 py-1.5 rounded-lg">
                  <span className="text-gold-dark">&#9733;</span>
                  <span className="text-sm font-semibold text-navy">{listing.avg_rating}</span>
                  <span className="text-xs text-gray-400">({listing.review_count} reviews)</span>
                </div>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-cream rounded-lg p-4 text-center">
              <div className="text-[11px] text-gold-muted tracking-wider mb-1">CAPACITY</div>
              <div className="text-lg text-navy font-semibold">Up to {listing.capacity}</div>
            </div>
            <div className="bg-cream rounded-lg p-4 text-center">
              <div className="text-[11px] text-gold-muted tracking-wider mb-1">SIZE</div>
              <div className="text-lg text-navy font-semibold">{listing.square_feet?.toLocaleString() || "N/A"} sq ft</div>
            </div>
            <div className="bg-cream rounded-lg p-4 text-center">
              <div className="text-[11px] text-gold-muted tracking-wider mb-1">AVAILABILITY</div>
              <div className="text-sm text-navy font-semibold">
                {listing.availability_type === "year_round"
                  ? "Year-round"
                  : listing.availability_type === "seasonal"
                  ? `${listing.available_from ? formatDate(listing.available_from) : ""} - ${listing.available_to ? formatDate(listing.available_to) : ""}`
                  : "Flexible"}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h2 className="text-sm text-gold-muted tracking-[2px] mb-3 font-sans">ABOUT THIS SPACE</h2>
            <p className="text-[15px] text-gray-600 leading-relaxed font-sans">{listing.description}</p>
          </div>

          {/* Features */}
          <div className="mb-8">
            <h2 className="text-sm text-gold-muted tracking-[2px] mb-3 font-sans">FEATURES</h2>
            <div className="flex flex-wrap gap-2">
              {listing.features.map((f, i) => (
                <span key={i} className="px-4 py-2 bg-cream rounded-full text-sm text-gray-600 font-sans">{f}</span>
              ))}
            </div>
          </div>

          {/* Rules */}
          {listing.rules.length > 0 && (
            <div className="mb-8">
              <h2 className="text-sm text-gold-muted tracking-[2px] mb-3 font-sans">SPACE RULES</h2>
              <ul className="space-y-1.5">
                {listing.rules.map((r, i) => (
                  <li key={i} className="text-sm text-gray-600 font-sans flex items-start gap-2">
                    <span className="text-gold-dark mt-0.5">&#8226;</span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Host info */}
          {listing.host && (
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h2 className="text-sm text-gold-muted tracking-[2px] mb-4 font-sans">YOUR HOST</h2>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-navy flex items-center justify-center text-gold text-xl font-bold">
                  {(listing.host.full_name?.[0] || "H").toUpperCase()}
                </div>
                <div>
                  <h3 className="text-lg text-navy">{listing.host.full_name || "Host"}</h3>
                  {listing.host.company_name && (
                    <p className="text-xs text-gold-muted font-sans">{listing.host.company_name}</p>
                  )}
                  {listing.host.is_verified && (
                    <span className="inline-flex items-center gap-1 text-xs text-green-700 font-sans mt-1">
                      &#10003; Verified Host
                    </span>
                  )}
                </div>
              </div>
              {listing.host.bio && (
                <p className="text-sm text-gray-500 font-sans mt-3 leading-relaxed">{listing.host.bio}</p>
              )}
            </div>
          )}
        </div>

        {/* Booking sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm sticky top-24">
            <div className="flex items-baseline justify-between mb-5">
              <div>
                <span className="text-2xl font-semibold text-navy">{formatCents(listing.hourly_rate)}</span>
                <span className="text-sm text-gray-400">/hr</span>
              </div>
              <span className="text-xs text-gold-muted font-sans">min {listing.min_hours} hours</span>
            </div>

            {/* Hour selector */}
            <div className="mb-4">
              <label className="text-xs text-gold-muted font-sans tracking-wider block mb-1">HOURS</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setHours(Math.max(listing.min_hours, hours - 1))}
                  className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-lg text-navy hover:bg-cream"
                >
                  &minus;
                </button>
                <span className="text-xl font-semibold text-navy w-8 text-center">{hours}</span>
                <button
                  onClick={() => setHours(hours + 1)}
                  className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-lg text-navy hover:bg-cream"
                >
                  +
                </button>
              </div>
            </div>

            {/* Price breakdown */}
            <div className="border-t border-gray-100 pt-4 space-y-2 mb-4">
              <div className="flex justify-between text-sm font-sans">
                <span className="text-gray-500">{formatCents(listing.hourly_rate)} x {hours} hrs</span>
                <span className="text-navy">{formatCents(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm font-sans">
                <span className="text-gray-500">Cleaning fee</span>
                <span className="text-navy">{formatCents(listing.cleaning_fee)}</span>
              </div>
              <div className="flex justify-between text-sm font-sans">
                <span className="text-gray-500">Service fee</span>
                <span className="text-navy">{formatCents(serviceFee)}</span>
              </div>
              <div className="border-t border-gray-100 pt-2 flex justify-between font-semibold">
                <span className="text-navy">Total</span>
                <span className="text-navy">{formatCents(total)}</span>
              </div>
            </div>

            {/* Booking form */}
            {!showBookingForm ? (
              <button
                onClick={() => setShowBookingForm(true)}
                className="w-full py-3.5 bg-navy text-gold text-sm font-sans font-semibold rounded-lg tracking-[2px] hover:bg-navy-light transition-colors"
              >
                REQUEST TO BOOK
              </button>
            ) : (
              <div className="space-y-3 border-t border-gray-100 pt-4">
                <h3 className="text-sm font-semibold text-navy">Booking Details</h3>
                <div>
                  <label className="text-xs text-gold-muted font-sans block mb-1">EVENT DATE</label>
                  <input type="date" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm font-sans focus:outline-none focus:border-navy" />
                </div>
                <div>
                  <label className="text-xs text-gold-muted font-sans block mb-1">START TIME</label>
                  <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm font-sans focus:outline-none focus:border-navy" />
                </div>
                <div>
                  <label className="text-xs text-gold-muted font-sans block mb-1">EVENT TYPE</label>
                  <select value={eventType} onChange={(e) => setEventType(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm font-sans bg-white focus:outline-none focus:border-navy">
                    <option value="">Select...</option>
                    {["Wedding", "Corporate Event", "Pop-Up Shop", "Photo Shoot", "Private Party", "Art Exhibition", "Brand Activation", "Other"].map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gold-muted font-sans block mb-1">EXPECTED GUESTS</label>
                  <input type="number" value={guestCount} onChange={(e) => setGuestCount(e.target.value)} max={listing.capacity}
                    placeholder={`Max ${listing.capacity}`}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm font-sans focus:outline-none focus:border-navy" />
                </div>
                <div>
                  <label className="text-xs text-gold-muted font-sans block mb-1">MESSAGE TO HOST</label>
                  <textarea value={eventDescription} onChange={(e) => setEventDescription(e.target.value)} rows={3}
                    placeholder="Tell the host about your event..."
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm font-sans focus:outline-none focus:border-navy resize-none" />
                </div>
                {user ? (
                  <button className="w-full py-3.5 bg-navy text-gold text-sm font-sans font-semibold rounded-lg tracking-[2px] hover:bg-navy-light transition-colors">
                    SEND REQUEST
                  </button>
                ) : (
                  <Link href="/auth/" className="block w-full py-3.5 bg-navy text-gold text-sm font-sans font-semibold rounded-lg tracking-[2px] hover:bg-navy-light transition-colors text-center">
                    SIGN IN TO BOOK
                  </Link>
                )}
                <button onClick={() => setShowBookingForm(false)} className="w-full py-2 text-sm text-gray-400 font-sans hover:text-gray-600">
                  Cancel
                </button>
              </div>
            )}

            {listing.security_deposit > 0 && (
              <p className="text-[11px] text-gray-400 font-sans mt-3 text-center">
                Security deposit of {formatCents(listing.security_deposit)} may apply
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ListingPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center"><div className="w-8 h-8 border-2 border-navy border-t-transparent rounded-full animate-spin" /></div>}>
      <ListingContent />
    </Suspense>
  );
}
