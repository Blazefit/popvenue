"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ListingCard from "@/components/listing/ListingCard";
import { getFeaturedListings } from "@/lib/listings";
import { SPACE_TYPES } from "@/lib/constants";
import { Listing } from "@/types";

export default function HomePage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFeaturedListings().then((data) => {
      setListings(data);
      setLoading(false);
    });
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: "radial-gradient(circle at 25% 25%, rgba(232,213,183,0.3) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(232,213,183,0.2) 0%, transparent 50%)"
          }} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-normal text-gold mb-4 leading-tight tracking-wide">
              Find Your Perfect Space in Naples
            </h1>
            <p className="text-lg md:text-xl text-gold-muted mb-8 leading-relaxed font-sans">
              The marketplace for short-term event venues and pop-up spaces. From waterfront estates to 5th Avenue storefronts.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/search/"
                className="inline-flex items-center justify-center px-8 py-3.5 bg-gold text-navy font-sans text-sm font-semibold rounded tracking-wider hover:bg-gold-dark transition-colors"
              >
                BROWSE SPACES
              </Link>
              <Link
                href="/list-your-space/"
                className="inline-flex items-center justify-center px-8 py-3.5 border border-gold text-gold font-sans text-sm rounded tracking-wider hover:bg-gold/10 transition-colors"
              >
                LIST YOUR SPACE
              </Link>
            </div>
          </div>

          {/* Stats bar */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "$80B+", label: "US pop-up retail revenue" },
              { value: "$343/hr", label: "Avg Naples venue rate" },
              { value: "6-8 mo", label: "Luxury homes sit empty" },
              { value: "19", label: "Peerspace listings (we have more)" },
            ].map((stat, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm border border-gold/10 rounded-lg px-4 py-3 text-center">
                <div className="text-xl md:text-2xl font-semibold text-gold">{stat.value}</div>
                <div className="text-[11px] text-gold-muted mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-normal text-navy text-center mb-12 tracking-wide">
            How PopVenue Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Discover", desc: "Browse curated event spaces across Naples \u2014 luxury homes, retail storefronts, galleries, and more.", icon: "\u{1F50D}" },
              { step: "2", title: "Book", desc: "Request your preferred dates and times. The host reviews and approves your booking.", icon: "\u{1F4C5}" },
              { step: "3", title: "Host", desc: "Show up and make it happen. We handle coordination so you can focus on your event.", icon: "\u{2728}" },
            ].map((item) => (
              <div key={item.step} className="text-center px-4">
                <div className="w-16 h-16 rounded-full bg-navy flex items-center justify-center text-2xl mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-navy mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 font-sans leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Space Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-normal text-navy mb-3 tracking-wide">
            Explore by Category
          </h2>
          <p className="text-sm text-gold-muted mb-10">Find the perfect space for any occasion.</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {SPACE_TYPES.map((type) => (
              <Link
                key={type.value}
                href={`/search/?type=${type.value}`}
                className="bg-cream rounded-xl p-5 text-center card-hover border border-transparent hover:border-gold/30"
              >
                <div className="text-4xl mb-3">{type.emoji}</div>
                <h3 className="text-sm font-semibold text-navy mb-1">{type.label}</h3>
                <p className="text-[11px] text-gray-500 font-sans leading-snug">{type.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-normal text-navy tracking-wide">Featured Spaces</h2>
              <p className="text-sm text-gold-muted mt-1">Hand-picked venues in Naples & Southwest Florida</p>
            </div>
            <Link href="/search/" className="text-sm text-gold-dark hover:text-navy transition-colors font-sans">
              View all &rarr;
            </Link>
          </div>
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm animate-pulse">
                  <div className="h-44 bg-gray-200" />
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-100 rounded w-1/2" />
                    <div className="h-5 bg-gray-200 rounded w-1/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {listings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Neighborhoods */}
      <section className="py-16 bg-navy-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-normal text-gold text-center mb-10 tracking-wide">
            Naples Neighborhoods
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Old Naples", desc: "5th Ave & 3rd Street" },
              { name: "Port Royal", desc: "Exclusive waterfront estates" },
              { name: "Vanderbilt Beach", desc: "Resort-style villas" },
              { name: "North Naples", desc: "Mercato & Waterside" },
              { name: "Royal Harbor", desc: "Gulf access properties" },
              { name: "Pelican Bay", desc: "Gated luxury community" },
              { name: "Naples Bay", desc: "Bayfront galleries & dining" },
              { name: "Marco Island", desc: "Island paradise venues" },
            ].map((n) => (
              <Link
                key={n.name}
                href={`/search/?neighborhood=${encodeURIComponent(n.name)}`}
                className="bg-white/5 backdrop-blur-sm border border-gold/10 rounded-lg p-4 hover:bg-white/10 transition-colors"
              >
                <h3 className="text-sm font-semibold text-gold">{n.name}</h3>
                <p className="text-xs text-gold-muted mt-1">{n.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-normal text-navy mb-4 tracking-wide">
            Own a Space in Naples?
          </h2>
          <p className="text-gray-500 font-sans mb-8 max-w-xl mx-auto">
            Your luxury home, retail space, or venue could be earning revenue when it&apos;s not in use. List for free and start hosting events.
          </p>
          <Link
            href="/list-your-space/"
            className="inline-flex items-center justify-center px-10 py-4 bg-navy text-gold font-sans text-sm font-semibold rounded tracking-[2px] hover:bg-navy-light transition-colors"
          >
            LIST YOUR SPACE
          </Link>
        </div>
      </section>
    </div>
  );
}
