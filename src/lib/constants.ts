import { SpaceType } from "@/types";

export const SPACE_TYPES: { value: SpaceType; label: string; emoji: string; description: string }[] = [
  { value: "luxury_home", label: "Luxury Homes", emoji: "\u{1F3E1}", description: "Empty seasonal homes with pools, waterfronts, and designer interiors" },
  { value: "vacant_retail", label: "Vacant Retail", emoji: "\u{1F3EA}", description: "Empty storefronts on 5th Ave, 3rd Street South, Mercato" },
  { value: "outdoor_estate", label: "Outdoor Estates", emoji: "\u{1F334}", description: "Large properties with manicured grounds and waterfront access" },
  { value: "commercial_flex", label: "Commercial Flex", emoji: "\u{1F3E2}", description: "Warehouses, office suites, and multi-use spaces" },
  { value: "restaurant_offhours", label: "Restaurant Off-Hours", emoji: "\u{1F37D}\u{FE0F}", description: "Restaurants available during closed hours for private events" },
  { value: "gallery_cultural", label: "Gallery & Cultural", emoji: "\u{1F3A8}", description: "Art galleries, studios, and cultural spaces" },
];

export const NEIGHBORHOODS = [
  "Old Naples",
  "Port Royal",
  "Royal Harbor",
  "Vanderbilt Beach",
  "North Naples",
  "Naples Bay",
  "Pelican Bay",
  "Park Shore",
  "Coquina Sands",
  "Aqualane Shores",
  "Naples Park",
  "Pine Ridge",
  "Marco Island",
  "Bonita Springs",
];

export const EVENT_TYPES = [
  "Wedding",
  "Corporate Event",
  "Pop-Up Shop",
  "Photo/Video Shoot",
  "Private Party",
  "Art Exhibition",
  "Wine Tasting",
  "Cooking Class",
  "Fitness Pop-Up",
  "Brand Activation",
  "Fundraiser",
  "Workshop",
  "Retreat",
  "Market/Fair",
  "Other",
];

export const CAPACITY_RANGES = [
  { label: "Up to 20", min: 0, max: 20 },
  { label: "21-50", min: 21, max: 50 },
  { label: "51-100", min: 51, max: 100 },
  { label: "100+", min: 101, max: 9999 },
];

export const PRICE_RANGES = [
  { label: "Under $150/hr", min: 0, max: 15000 },
  { label: "$150-300/hr", min: 15000, max: 30000 },
  { label: "$300-500/hr", min: 30000, max: 50000 },
  { label: "$500+/hr", min: 50000, max: 999999 },
];

export const SERVICE_FEE_PERCENT = 0.12; // 12% service fee
export const HOST_FEE_PERCENT = 0.03; // 3% host fee
