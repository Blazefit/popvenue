"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import AuthGuard from "@/components/auth/AuthGuard";

function EarningsContent() {
  const { user } = useAuth();

  const earningsCards = [
    { label: "Total Earnings", value: "$0.00", sublabel: "All time" },
    { label: "This Month", value: "$0.00", sublabel: "March 2026" },
    { label: "Pending Payouts", value: "$0.00", sublabel: "Processing" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-gold-muted font-sans mb-3">
          <Link href="/dashboard/" className="hover:text-navy transition-colors">
            Dashboard
          </Link>
          <span>/</span>
          <span className="text-navy">Earnings</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-normal text-navy tracking-wide">Earnings</h1>
        <p className="text-sm text-gold-muted font-sans mt-1">
          Track your revenue, payouts, and transaction history.
        </p>
      </div>

      {/* Earnings Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {earningsCards.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gold-muted font-sans uppercase tracking-wider">
                {card.label}
              </span>
              <svg className="w-5 h-5 text-gold-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="text-3xl font-semibold text-navy mb-1">{card.value}</div>
            <span className="text-xs text-gold-muted font-sans">{card.sublabel}</span>
          </div>
        ))}
      </div>

      {/* Earnings Chart Placeholder */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-normal text-navy tracking-wide">Earnings Overview</h2>
          <div className="flex gap-1 bg-cream rounded-lg p-1">
            {["7D", "30D", "90D", "1Y"].map((period) => (
              <button
                key={period}
                className={`px-3 py-1 text-xs font-sans rounded transition-colors ${
                  period === "30D" ? "bg-navy text-gold" : "text-charcoal hover:bg-gray-200"
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>

        <div className="relative h-64 flex flex-col items-center justify-center rounded-lg bg-cream border-2 border-dashed border-gray-200">
          {/* Faux chart grid lines */}
          <div className="absolute inset-4 flex flex-col justify-between opacity-20">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="border-b border-gray-300" />
            ))}
          </div>

          <div className="relative z-10 text-center">
            <svg className="w-10 h-10 text-gold-muted mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <p className="text-sm text-navy font-sans font-medium mb-1">No earnings data yet</p>
            <p className="text-xs text-gold-muted font-sans">
              Earnings chart will appear after your first booking.
            </p>
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-normal text-navy tracking-wide mb-6">Transaction History</h2>

        {/* Table Header */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-sans">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-3 px-4 text-xs text-gold-muted uppercase tracking-wider font-medium">
                  Date
                </th>
                <th className="text-left py-3 px-4 text-xs text-gold-muted uppercase tracking-wider font-medium">
                  Description
                </th>
                <th className="text-left py-3 px-4 text-xs text-gold-muted uppercase tracking-wider font-medium">
                  Listing
                </th>
                <th className="text-left py-3 px-4 text-xs text-gold-muted uppercase tracking-wider font-medium">
                  Status
                </th>
                <th className="text-right py-3 px-4 text-xs text-gold-muted uppercase tracking-wider font-medium">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={5} className="py-16 text-center">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-cream flex items-center justify-center mb-3">
                      <svg className="w-6 h-6 text-gold-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    </div>
                    <p className="text-sm text-navy font-medium mb-1">No transactions yet</p>
                    <p className="text-xs text-gold-muted">
                      Your payout history will appear here after completed bookings.
                    </p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Payout Info */}
      <div className="mt-6 bg-navy-gradient rounded-xl p-6 text-center">
        <h3 className="text-lg font-normal text-gold tracking-wide mb-2">Payout Information</h3>
        <p className="text-sm text-gold-muted font-sans max-w-lg mx-auto mb-4">
          Payouts are processed within 3-5 business days after each completed booking. Connect your bank account or Stripe to receive payments.
        </p>
        <button className="px-6 py-2.5 bg-gold text-navy text-sm font-sans font-semibold rounded tracking-wider hover:bg-gold-dark transition-colors">
          Set Up Payouts
        </button>
      </div>
    </div>
  );
}

export default function EarningsPage() {
  return (
    <AuthGuard>
      <EarningsContent />
    </AuthGuard>
  );
}
