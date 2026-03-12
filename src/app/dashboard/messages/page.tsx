"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import AuthGuard from "@/components/auth/AuthGuard";

function MessagesContent() {
  const { user } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-gold-muted font-sans mb-3">
          <Link href="/dashboard/" className="hover:text-navy transition-colors">
            Dashboard
          </Link>
          <span>/</span>
          <span className="text-navy">Messages</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-normal text-navy tracking-wide">Messages</h1>
        <p className="text-sm text-gold-muted font-sans mt-1">
          Communicate with renters about bookings and inquiries.
        </p>
      </div>

      {/* Messages Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-[60vh]">
        {/* Thread List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Search */}
          <div className="p-4 border-b border-gray-100">
            <div className="relative">
              <svg
                className="w-4 h-4 text-gold-muted absolute left-3 top-1/2 -translate-y-1/2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                placeholder="Search messages..."
                className="w-full pl-9 pr-4 py-2 text-sm font-sans bg-cream border border-gray-200 rounded-lg focus:outline-none focus:border-gold-dark focus:ring-1 focus:ring-gold-dark"
              />
            </div>
          </div>

          {/* Empty Thread List */}
          <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
            <div className="w-14 h-14 rounded-full bg-cream flex items-center justify-center mb-4">
              <svg className="w-7 h-7 text-gold-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </div>
            <p className="text-sm text-navy font-sans font-medium mb-1">No messages yet</p>
            <p className="text-xs text-gold-muted font-sans leading-relaxed">
              Messages will appear here when renters inquire about your spaces.
            </p>
          </div>

          {/* Placeholder Thread Items (visual preview) */}
          <div className="border-t border-gray-100">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-4 py-3 border-b border-gray-50 opacity-30"
              >
                <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="h-3 bg-gray-200 rounded w-24 mb-1.5" />
                  <div className="h-2.5 bg-gray-100 rounded w-36" />
                </div>
                <div className="h-2 bg-gray-100 rounded w-10" />
              </div>
            ))}
          </div>
        </div>

        {/* Conversation Panel */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col">
          <div className="flex-1 flex flex-col items-center justify-center py-16 px-6 text-center">
            <div className="w-20 h-20 rounded-full bg-cream flex items-center justify-center mb-5">
              <svg className="w-10 h-10 text-gold-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h2 className="text-lg font-normal text-navy tracking-wide mb-2">Your Inbox</h2>
            <p className="text-sm text-gold-muted font-sans max-w-sm leading-relaxed">
              Select a conversation from the list to view messages. Renters can message you about availability, event details, and booking inquiries.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MessagesPage() {
  return (
    <AuthGuard>
      <MessagesContent />
    </AuthGuard>
  );
}
