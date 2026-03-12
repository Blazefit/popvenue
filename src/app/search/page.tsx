"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ListingCard from "@/components/listing/ListingCard";
import { getListings, ListingFilters } from "@/lib/listings";
import { SPACE_TYPES, NEIGHBORHOODS } from "@/lib/constants";
import { Listing, SpaceType } from "@/types";

function SearchContent() {
  const searchParams = useSearchParams();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [selectedTypes, setSelectedTypes] = useState<SpaceType[]>(() => {
    const t = searchParams?.get("type") ?? null;
    return t ? [t as SpaceType] : [];
  });
  const [selectedNeighborhoods, setSelectedNeighborhoods] = useState<string[]>(() => {
    const n = searchParams?.get("neighborhood") ?? null;
    return n ? [n] : [];
  });
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 999999]);
  const [sortBy, setSortBy] = useState<ListingFilters["sortBy"]>("newest");
  const [searchQuery, setSearchQuery] = useState(searchParams?.get("q") || "");

  const fetchListings = useCallback(async () => {
    setLoading(true);
    try {
      const filters: ListingFilters = {
        spaceTypes: selectedTypes.length ? selectedTypes : undefined,
        neighborhoods: selectedNeighborhoods.length ? selectedNeighborhoods : undefined,
        minPrice: priceRange[0] || undefined,
        maxPrice: priceRange[1] < 999999 ? priceRange[1] : undefined,
        search: searchQuery || undefined,
        sortBy,
      };
      const data = await getListings(filters);
      setListings(data);
    } catch (err) {
      console.error("Failed to fetch listings", err);
    }
    setLoading(false);
  }, [selectedTypes, selectedNeighborhoods, priceRange, sortBy, searchQuery]);

  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  const toggleType = (type: SpaceType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const toggleNeighborhood = (n: string) => {
    setSelectedNeighborhoods((prev) =>
      prev.includes(n) ? prev.filter((x) => x !== n) : [...prev, n]
    );
  };

  const clearFilters = () => {
    setSelectedTypes([]);
    setSelectedNeighborhoods([]);
    setPriceRange([0, 999999]);
    setSearchQuery("");
  };

  const activeFilterCount = selectedTypes.length + selectedNeighborhoods.length + (priceRange[0] > 0 || priceRange[1] < 999999 ? 1 : 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Search header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-normal text-navy tracking-wide mb-4">Browse Spaces</h1>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, neighborhood, or keyword..."
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm font-sans focus:outline-none focus:border-navy bg-white"
            />
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className={`px-4 py-2.5 border rounded-lg text-sm font-sans flex items-center gap-2 transition-colors ${
                filtersOpen || activeFilterCount > 0
                  ? "border-navy bg-navy text-gold"
                  : "border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              Filters{activeFilterCount > 0 && ` (${activeFilterCount})`}
            </button>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as ListingFilters["sortBy"])}
              className="px-3 py-2.5 border border-gray-200 rounded-lg text-sm font-sans bg-white focus:outline-none"
            >
              <option value="newest">Newest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Filters panel */}
      {filtersOpen && (
        <div className="bg-white rounded-xl border border-gray-100 p-6 mb-8 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-navy tracking-wider">FILTERS</h3>
            {activeFilterCount > 0 && (
              <button onClick={clearFilters} className="text-xs text-gold-dark font-sans hover:underline">
                Clear all
              </button>
            )}
          </div>

          {/* Space types */}
          <div className="mb-5">
            <h4 className="text-xs text-gold-muted mb-2 font-sans tracking-wider">SPACE TYPE</h4>
            <div className="flex flex-wrap gap-2">
              {SPACE_TYPES.map((type) => (
                <button
                  key={type.value}
                  onClick={() => toggleType(type.value)}
                  className={`px-3 py-1.5 rounded-full text-xs font-sans transition-colors ${
                    selectedTypes.includes(type.value)
                      ? "bg-navy text-gold"
                      : "bg-cream text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {type.emoji} {type.label}
                </button>
              ))}
            </div>
          </div>

          {/* Neighborhoods */}
          <div className="mb-5">
            <h4 className="text-xs text-gold-muted mb-2 font-sans tracking-wider">NEIGHBORHOOD</h4>
            <div className="flex flex-wrap gap-2">
              {NEIGHBORHOODS.slice(0, 10).map((n) => (
                <button
                  key={n}
                  onClick={() => toggleNeighborhood(n)}
                  className={`px-3 py-1.5 rounded-full text-xs font-sans transition-colors ${
                    selectedNeighborhoods.includes(n)
                      ? "bg-navy text-gold"
                      : "bg-cream text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          {/* Price range */}
          <div>
            <h4 className="text-xs text-gold-muted mb-2 font-sans tracking-wider">PRICE RANGE</h4>
            <div className="flex flex-wrap gap-2">
              {[
                { label: "All", range: [0, 999999] as [number, number] },
                { label: "Under $200/hr", range: [0, 20000] as [number, number] },
                { label: "$200-400/hr", range: [20000, 40000] as [number, number] },
                { label: "$400+/hr", range: [40000, 999999] as [number, number] },
              ].map((p) => (
                <button
                  key={p.label}
                  onClick={() => setPriceRange(p.range)}
                  className={`px-3 py-1.5 rounded-full text-xs font-sans transition-colors ${
                    priceRange[0] === p.range[0] && priceRange[1] === p.range[1]
                      ? "bg-navy text-gold"
                      : "bg-cream text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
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
      ) : listings.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-5xl mb-4">{"\u{1F50D}"}</div>
          <h3 className="text-lg text-navy mb-2">No spaces found</h3>
          <p className="text-sm text-gray-500 font-sans mb-4">Try adjusting your filters or search query.</p>
          <button onClick={clearFilters} className="text-sm text-gold-dark hover:underline font-sans">
            Clear all filters
          </button>
        </div>
      ) : (
        <>
          <p className="text-sm text-gold-muted font-sans mb-4">{listings.length} space{listings.length !== 1 ? "s" : ""} found</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center"><div className="w-8 h-8 border-2 border-navy border-t-transparent rounded-full animate-spin" /></div>}>
      <SearchContent />
    </Suspense>
  );
}
