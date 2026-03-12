export type SpaceType =
  | "luxury_home"
  | "vacant_retail"
  | "outdoor_estate"
  | "commercial_flex"
  | "restaurant_offhours"
  | "gallery_cultural";

export type UserRole = "host" | "renter" | "both" | "admin";

export type ListingStatus = "draft" | "active" | "paused" | "archived";

export type BookingStatus =
  | "pending"
  | "approved"
  | "declined"
  | "confirmed"
  | "cancelled"
  | "completed"
  | "disputed";

export type AvailabilityType = "year_round" | "seasonal" | "flexible";

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  bio: string | null;
  role: UserRole;
  company_name: string | null;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface ListingPhoto {
  path: string;
  url: string;
  order: number;
  caption?: string;
}

export interface Listing {
  id: string;
  host_id: string;
  title: string;
  description: string | null;
  space_type: SpaceType;
  address: string | null;
  neighborhood: string | null;
  city: string;
  state: string;
  zip: string | null;
  latitude: number | null;
  longitude: number | null;
  capacity: number;
  square_feet: number | null;
  hourly_rate: number; // cents
  min_hours: number;
  daily_rate: number | null;
  cleaning_fee: number;
  security_deposit: number;
  availability_type: AvailabilityType;
  available_from: string | null;
  available_to: string | null;
  features: string[];
  rules: string[];
  photos: ListingPhoto[];
  cover_photo_url: string | null;
  status: ListingStatus;
  is_featured: boolean;
  view_count: number;
  booking_count: number;
  avg_rating: number | null;
  review_count: number;
  created_at: string;
  updated_at: string;
  // Joined
  host?: Profile;
}

export interface Booking {
  id: string;
  listing_id: string;
  renter_id: string;
  host_id: string;
  event_date: string;
  start_time: string;
  end_time: string;
  total_hours: number;
  end_date: string | null;
  hourly_rate: number;
  subtotal: number;
  cleaning_fee: number;
  security_deposit: number;
  service_fee: number;
  host_payout: number;
  total_price: number;
  event_type: string | null;
  event_description: string | null;
  guest_count: number | null;
  status: BookingStatus;
  host_message: string | null;
  cancellation_reason: string | null;
  paid_at: string | null;
  approved_at: string | null;
  declined_at: string | null;
  cancelled_at: string | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
  // Joined
  listing?: Listing;
  renter?: Profile;
  host?: Profile;
}

export interface Review {
  id: string;
  booking_id: string;
  listing_id: string;
  reviewer_id: string;
  host_id: string;
  rating: number;
  title: string | null;
  body: string | null;
  host_response: string | null;
  host_responded_at: string | null;
  created_at: string;
  // Joined
  reviewer?: Profile;
}

export interface Message {
  id: string;
  booking_id: string;
  sender_id: string;
  recipient_id: string;
  body: string;
  read_at: string | null;
  created_at: string;
  // Joined
  sender?: Profile;
}

export interface Favorite {
  id: string;
  user_id: string;
  listing_id: string;
  created_at: string;
}

// ── Turnover Management ──────────────────────────────────────

export type PropertyType = "condo" | "house" | "villa";
export type PoolType = "none" | "community" | "private";
export type LockType = "smart_lock" | "lockbox" | "key";
export type TurnoverStatus = "upcoming" | "in_progress" | "completed" | "issue";
export type TurnoverTaskType = "clean" | "inspect" | "pool" | "restock" | "prep";
export type TurnoverTaskStatus = "pending" | "in_progress" | "done" | "skipped" | "issue";
export type TeamRole = "cleaner" | "pool_tech" | "handyman" | "inspector";

export interface RentalProperty {
  id: string;
  user_id: string;
  name: string;
  address: string | null;
  city: string;
  state: string;
  zip: string;
  neighborhood: string | null;
  beds: number;
  baths: number;
  nightly_rate: number;
  property_type: PropertyType;
  pool_type: PoolType;
  lock_type: LockType;
  hoa_rules: string | null;
  special_notes: string | null;
  ical_url: string | null;
  active: boolean;
  created_at: string;
  updated_at: string;
}

export interface TeamMember {
  id: string;
  user_id: string;
  name: string;
  phone: string | null;
  email: string | null;
  role: TeamRole;
  notes: string | null;
  active: boolean;
  created_at: string;
}

export interface Turnover {
  id: string;
  user_id: string;
  property_id: string;
  checkout_date: string;
  checkin_date: string | null;
  guest_name_out: string | null;
  guest_name_in: string | null;
  status: TurnoverStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
  // Joined
  property?: RentalProperty;
}

export interface TurnoverTask {
  id: string;
  user_id: string;
  turnover_id: string;
  property_id: string;
  task_type: TurnoverTaskType;
  title: string;
  assigned_to: string | null;
  status: TurnoverTaskStatus;
  sort_order: number;
  due_date: string | null;
  due_time: string | null;
  completed_at: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  // Joined
  property?: RentalProperty;
  team_member?: TeamMember;
  turnover?: Turnover;
}

export interface ChecklistTemplate {
  id: string;
  user_id: string;
  property_id: string | null;
  task_type: TurnoverTaskType;
  title: string;
  sort_order: number;
  created_at: string;
  // Joined
  items?: ChecklistTemplateItem[];
  property?: RentalProperty;
}

export interface ChecklistTemplateItem {
  id: string;
  template_id: string;
  label: string;
  sort_order: number;
  photo_required: boolean;
}

export interface TaskChecklistItem {
  id: string;
  task_id: string;
  label: string;
  sort_order: number;
  photo_required: boolean;
  checked: boolean;
  checked_at: string | null;
}

export interface TaskPhoto {
  id: string;
  task_id: string;
  url: string;
  caption: string | null;
  uploaded_at: string;
  approved: boolean;
}
