"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AuthGuard from "@/components/auth/AuthGuard";
import TurnoverNav from "@/components/dashboard/TurnoverNav";
import { getChecklistTemplates } from "@/lib/turnover-checklists";
import { ChecklistTemplate } from "@/types";
import { getTaskTypeEmoji, getTaskTypeLabel } from "@/lib/turnover-constants";

function ChecklistsContent() {
  const [templates, setTemplates] = useState<ChecklistTemplate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getChecklistTemplates().then((data) => {
      setTemplates(data);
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
          <span className="text-navy">Checklists</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-normal text-navy tracking-wide">
              Checklist Templates
            </h1>
            <p className="text-sm text-gold-muted font-sans mt-1">
              Create reusable checklists for cleaning, inspection, and other tasks.
            </p>
          </div>
        </div>
      </div>

      <TurnoverNav />

      {/* Templates */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 animate-pulse">
              <div className="h-5 bg-gray-200 rounded w-1/3 mb-3" />
              <div className="space-y-2">
                <div className="h-3 bg-gray-100 rounded w-3/4" />
                <div className="h-3 bg-gray-100 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : templates.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-cream flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gold-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <p className="text-sm text-navy font-sans font-medium mb-1">No templates yet</p>
          <p className="text-xs text-gold-muted font-sans">
            Create checklist templates to standardize your turnover tasks.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {templates.map((template) => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>
      )}
    </div>
  );
}

function TemplateCard({ template }: { template: ChecklistTemplate }) {
  const [expanded, setExpanded] = useState(false);
  const items = template.items ?? [];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-5 py-4 flex items-center justify-between hover:bg-cream/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-lg">{getTaskTypeEmoji(template.task_type)}</span>
          <div className="text-left">
            <h3 className="text-sm font-semibold text-navy">{template.title}</h3>
            <p className="text-xs text-gold-muted font-sans mt-0.5">
              {getTaskTypeLabel(template.task_type)}
              {template.property ? ` \u00B7 ${template.property.name}` : " \u00B7 All Properties"}
              {" \u00B7 "}
              {items.length} item{items.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>
        <svg
          className={`w-5 h-5 text-gold-muted transition-transform ${expanded ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {expanded && items.length > 0 && (
        <div className="border-t border-gray-100 px-5 py-3">
          <ul className="space-y-2">
            {items.map((item, idx) => (
              <li key={item.id} className="flex items-start gap-2.5 text-xs font-sans text-gray-600">
                <span className="w-5 h-5 rounded border border-gray-200 flex items-center justify-center text-[10px] text-gray-400 flex-shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="flex-1">{item.label}</span>
                {item.photo_required && (
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-blue-50 text-blue-500 flex-shrink-0">
                    Photo
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function ChecklistsPage() {
  return (
    <AuthGuard>
      <ChecklistsContent />
    </AuthGuard>
  );
}
