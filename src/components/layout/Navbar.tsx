"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";

export default function Navbar() {
  const { user, profile, signOut, loading } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-navy text-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex flex-col">
            <span className="text-xl tracking-[3px] font-normal text-gold">POPVENUE</span>
            <span className="text-[10px] tracking-[3px] text-gold-muted uppercase">Naples & Southwest Florida</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/search/" className="text-sm text-gold-muted hover:text-gold transition-colors">
              Browse Spaces
            </Link>
            <Link href="/how-it-works/" className="text-sm text-gold-muted hover:text-gold transition-colors">
              How It Works
            </Link>
            <Link href="/list-your-space/" className="text-sm text-gold-muted hover:text-gold transition-colors">
              List Your Space
            </Link>

            {loading ? (
              <div className="w-20 h-8 bg-navy-light rounded animate-pulse" />
            ) : user ? (
              <div className="relative">
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 border border-gold/30 rounded hover:bg-navy-light transition-colors"
                >
                  <span className="w-7 h-7 rounded-full bg-gold-dark flex items-center justify-center text-navy text-xs font-bold">
                    {(profile?.full_name?.[0] || user.email?.[0] || "U").toUpperCase()}
                  </span>
                  <span className="text-sm text-gold">{profile?.full_name?.split(" ")[0] || "Account"}</span>
                </button>
                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-1 z-50">
                    <Link href="/dashboard/" className="block px-4 py-2 text-sm text-charcoal hover:bg-cream" onClick={() => setMenuOpen(false)}>
                      Host Dashboard
                    </Link>
                    <Link href="/dashboard/renter/" className="block px-4 py-2 text-sm text-charcoal hover:bg-cream" onClick={() => setMenuOpen(false)}>
                      My Bookings
                    </Link>
                    <Link href="/dashboard/turnovers/" className="block px-4 py-2 text-sm text-charcoal hover:bg-cream" onClick={() => setMenuOpen(false)}>
                      Turnovers
                    </Link>
                    <Link href="/dashboard/messages/" className="block px-4 py-2 text-sm text-charcoal hover:bg-cream" onClick={() => setMenuOpen(false)}>
                      Messages
                    </Link>
                    <hr className="my-1 border-gray-100" />
                    <button
                      onClick={() => { signOut(); setMenuOpen(false); }}
                      className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/auth/" className="px-4 py-2 bg-gold text-navy text-sm rounded hover:bg-gold-dark transition-colors tracking-wide">
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 text-gold">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 border-t border-gold/10 pt-3 space-y-2">
            <Link href="/search/" className="block py-2 text-sm text-gold-muted" onClick={() => setMobileOpen(false)}>Browse Spaces</Link>
            <Link href="/how-it-works/" className="block py-2 text-sm text-gold-muted" onClick={() => setMobileOpen(false)}>How It Works</Link>
            <Link href="/list-your-space/" className="block py-2 text-sm text-gold-muted" onClick={() => setMobileOpen(false)}>List Your Space</Link>
            {user ? (
              <>
                <Link href="/dashboard/" className="block py-2 text-sm text-gold-muted" onClick={() => setMobileOpen(false)}>Dashboard</Link>
                <button onClick={() => { signOut(); setMobileOpen(false); }} className="block py-2 text-sm text-red-400">Sign Out</button>
              </>
            ) : (
              <Link href="/auth/" className="block py-2 text-sm text-gold" onClick={() => setMobileOpen(false)}>Sign In</Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
