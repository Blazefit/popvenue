"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/dashboard/turnovers/", label: "Overview" },
  { href: "/dashboard/turnovers/tasks/", label: "Tasks" },
  { href: "/dashboard/turnovers/properties/", label: "Properties" },
  { href: "/dashboard/turnovers/team/", label: "Team" },
  { href: "/dashboard/turnovers/checklists/", label: "Checklists" },
];

export default function TurnoverNav() {
  const pathname = usePathname();

  return (
    <div className="flex gap-1 mb-8 border-b border-gray-200 overflow-x-auto">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href || pathname === item.href.slice(0, -1);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`px-5 py-3 text-sm font-sans font-medium transition-colors border-b-2 -mb-px whitespace-nowrap ${
              isActive
                ? "border-navy text-navy"
                : "border-transparent text-gold-muted hover:text-navy hover:border-gray-300"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
