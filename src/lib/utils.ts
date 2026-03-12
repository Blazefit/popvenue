export function formatCents(cents: number): string {
  return `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

export function formatCentsDecimal(cents: number): string {
  return `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatTime(timeStr: string): string {
  const [h, m] = timeStr.split(":");
  const hour = parseInt(h);
  const ampm = hour >= 12 ? "PM" : "AM";
  const h12 = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
  return `${h12}:${m} ${ampm}`;
}

export function formatRating(rating: number | null): string {
  if (rating === null) return "New";
  return rating.toFixed(1);
}

export function pluralize(count: number, singular: string, plural?: string): string {
  return count === 1 ? `${count} ${singular}` : `${count} ${plural || singular + "s"}`;
}

export function getSpaceTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    luxury_home: "Luxury Home",
    vacant_retail: "Vacant Retail",
    outdoor_estate: "Outdoor Estate",
    commercial_flex: "Commercial Flex",
    restaurant_offhours: "Restaurant Off-Hours",
    gallery_cultural: "Gallery & Cultural",
  };
  return labels[type] || type;
}

export function getSpaceTypeEmoji(type: string): string {
  const emojis: Record<string, string> = {
    luxury_home: "\u{1F3E1}",
    vacant_retail: "\u{1F3EA}",
    outdoor_estate: "\u{1F334}",
    commercial_flex: "\u{1F3E2}",
    restaurant_offhours: "\u{1F37D}\u{FE0F}",
    gallery_cultural: "\u{1F3A8}",
  };
  return emojis[type] || "\u{1F3E0}";
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatDateShort(dateStr: string): string {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function isToday(dateStr: string): boolean {
  return dateStr === new Date().toISOString().split("T")[0];
}

export function isPast(dateStr: string): boolean {
  return dateStr < new Date().toISOString().split("T")[0];
}

export function calculateBookingTotal(
  hourlyRate: number,
  hours: number,
  cleaningFee: number,
  serviceFeePercent: number
) {
  const subtotal = hourlyRate * hours;
  const serviceFee = Math.round(subtotal * serviceFeePercent);
  return {
    subtotal,
    serviceFee,
    cleaningFee,
    total: subtotal + serviceFee + cleaningFee,
    hostPayout: subtotal - Math.round(subtotal * 0.03),
  };
}
