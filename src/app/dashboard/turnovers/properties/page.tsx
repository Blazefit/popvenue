"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AuthGuard from "@/components/auth/AuthGuard";
import TurnoverNav from "@/components/dashboard/TurnoverNav";
import { getProperties } from "@/lib/turnover-properties";
import { RentalProperty } from "@/types";

function PropertiesContent() {
  const [properties, setProperties] = useState<RentalProperty[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProperties().then((data) => {
      setProperties(data);
      setLoading(false);
    });
  }, []);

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
          <span className="text-navy">Properties</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-normal text-navy tracking-wide">
              Rental Properties
            </h1>
            <p className="text-sm text-gold-muted font-sans mt-1">
              Manage your vacation rental properties and iCal sync.
            </p>
          </div>
        </div>
      </div>

      <TurnoverNav />

      {/* Properties grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 animate-pulse">
              <div className="h-5 bg-gray-200 rounded w-3/4 mb-3" />
              <div className="h-3 bg-gray-100 rounded w-full mb-2" />
              <div className="h-3 bg-gray-100 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : properties.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-cream flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gold-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <p className="text-sm text-navy font-sans font-medium mb-1">No properties yet</p>
          <p className="text-xs text-gold-muted font-sans">
            Add your vacation rental properties to start managing turnovers.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}
    </div>
  );
}

function PropertyCard({ property }: { property: RentalProperty }) {
  const typeLabels: Record<string, string> = {
    condo: "Condo",
    house: "House",
    villa: "Villa",
  };
  const poolLabels: Record<string, string> = {
    none: "No Pool",
    community: "Community Pool",
    private: "Private Pool",
  };
  const lockLabels: Record<string, string> = {
    smart_lock: "Smart Lock",
    lockbox: "Lockbox",
    key: "Key",
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:border-gold/30 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-navy">{property.name}</h3>
          <p className="text-xs text-gold-muted font-sans mt-0.5">
            {property.neighborhood ?? property.city}, {property.state}
          </p>
        </div>
        <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-cream text-navy">
          {typeLabels[property.property_type] ?? property.property_type}
        </span>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 font-sans mb-3">
        <span>{property.beds} bed / {property.baths} bath</span>
        <span>${property.nightly_rate}/night</span>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3">
        <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-gray-50 text-gray-500">
          {poolLabels[property.pool_type] ?? property.pool_type}
        </span>
        <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-gray-50 text-gray-500">
          {lockLabels[property.lock_type] ?? property.lock_type}
        </span>
        {property.ical_url && (
          <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-blue-50 text-blue-600">
            iCal Linked
          </span>
        )}
      </div>

      {property.special_notes && (
        <p className="text-[11px] text-gray-400 font-sans italic truncate">
          {property.special_notes}
        </p>
      )}
    </div>
  );
}

export default function PropertiesPage() {
  return (
    <AuthGuard>
      <PropertiesContent />
    </AuthGuard>
  );
}
