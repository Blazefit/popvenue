-- PopVenue Naples - Seed Data
-- Run after all other schema files
--
-- IMPORTANT: Replace HOST_USER_ID below with an actual user UUID
-- from your auth.users table. You must sign up a host account first,
-- then paste that user's ID here before running this seed.
--
-- Example: After signing up as host@popvenue.com, run:
--   SELECT id FROM auth.users WHERE email = 'host@popvenue.com';
-- Then replace the variable below.

DO $$
DECLARE
    HOST_USER_ID UUID := '00000000-0000-0000-0000-000000000000'; -- REPLACE THIS
BEGIN

-- ============================================================
-- 1. Waterfront Estate - Royal Harbor
-- ============================================================
INSERT INTO public.listings (
    id, host_id, title, description, space_type,
    address, neighborhood, city, state, zip, latitude, longitude,
    capacity, square_feet, hourly_rate, min_hours, daily_rate,
    cleaning_fee, security_deposit,
    availability_type, available_from, available_to,
    features, rules, cover_photo_url,
    status, is_featured
) VALUES (
    gen_random_uuid(),
    HOST_USER_ID,
    'Waterfront Estate - Royal Harbor',
    'Stunning waterfront estate in the prestigious Royal Harbor neighborhood with panoramic bay views. This luxury property features a grand living room with floor-to-ceiling windows, a gourmet kitchen, and an expansive covered lanai overlooking the water. The manicured grounds include a heated pool, dock, and outdoor entertaining area perfect for upscale events. Ideal for product launches, corporate retreats, intimate weddings, and influencer content shoots.',
    'luxury_home',
    '2150 Kingfish Rd',
    'Royal Harbor',
    'Naples', 'FL', '34102',
    26.1295000, -81.7870000,
    80, 4200,
    45000, 4, 300000,     -- $450/hr, $3,000/day
    35000, 100000,         -- $350 cleaning, $1,000 deposit
    'seasonal', '2026-05-01', '2026-11-30',
    '["Waterfront Views", "Heated Pool", "Private Dock", "Gourmet Kitchen", "A/V System", "Grand Piano", "Covered Lanai", "Outdoor Dining", "Valet Parking Area", "WiFi"]'::jsonb,
    '["No smoking indoors", "Noise curfew at 10pm", "Catering must use approved vendors", "No fireworks", "Shoes off on white carpets"]'::jsonb,
    NULL,
    'active', true
);

-- ============================================================
-- 2. 5th Avenue Retail Space
-- ============================================================
INSERT INTO public.listings (
    id, host_id, title, description, space_type,
    address, neighborhood, city, state, zip, latitude, longitude,
    capacity, square_feet, hourly_rate, min_hours, daily_rate,
    cleaning_fee, security_deposit,
    availability_type,
    features, rules, cover_photo_url,
    status, is_featured
) VALUES (
    gen_random_uuid(),
    HOST_USER_ID,
    '5th Avenue Retail Space',
    'Prime street-level retail space on iconic 5th Avenue South, the heart of downtown Naples. This beautifully finished space features large display windows, polished concrete floors, exposed ductwork, and modern LED track lighting. Located steps from top restaurants and galleries, the space draws heavy foot traffic year-round. Perfect for pop-up shops, trunk shows, art exhibitions, and brand activations.',
    'vacant_retail',
    '650 5th Ave S',
    'Downtown 5th Avenue',
    'Naples', 'FL', '34102',
    26.1410000, -81.7960000,
    40, 1800,
    27500, 4, 180000,     -- $275/hr, $1,800/day
    15000, 50000,          -- $150 cleaning, $500 deposit
    'year_round',
    '["Street-Level Windows", "Track Lighting", "Polished Concrete Floors", "Restroom", "A/C", "WiFi", "Loading Access", "High Foot Traffic", "ADA Accessible"]'::jsonb,
    '["No wall modifications without approval", "Business hours 9am-10pm", "Signage must be approved", "Tenant responsible for own insurance"]'::jsonb,
    NULL,
    'active', true
);

-- ============================================================
-- 3. Vanderbilt Beach Villa
-- ============================================================
INSERT INTO public.listings (
    id, host_id, title, description, space_type,
    address, neighborhood, city, state, zip, latitude, longitude,
    capacity, square_feet, hourly_rate, min_hours, daily_rate,
    cleaning_fee, security_deposit,
    availability_type, available_from, available_to,
    features, rules, cover_photo_url,
    status, is_featured
) VALUES (
    gen_random_uuid(),
    HOST_USER_ID,
    'Vanderbilt Beach Villa',
    'Mediterranean-style villa just two blocks from Vanderbilt Beach. This elegant property offers a resort-like atmosphere with a tropical garden courtyard, saltwater pool, and open-concept interior. The spacious great room flows into a chef''s kitchen and out to the pool deck. Perfect for brand photoshoots, wellness retreats, intimate celebrations, and team offsites.',
    'luxury_home',
    '180 Connors Ave',
    'Vanderbilt Beach',
    'Naples', 'FL', '34108',
    26.2460000, -81.8130000,
    60, 3600,
    38000, 4, 250000,     -- $380/hr, $2,500/day
    30000, 75000,          -- $300 cleaning, $750 deposit
    'seasonal', '2026-06-01', '2026-10-31',
    '["Saltwater Pool", "Tropical Garden", "Chef Kitchen", "Open Floor Plan", "Outdoor Shower", "BBQ Grill", "Beach Equipment", "WiFi", "Sonos Sound System", "Parking for 10"]'::jsonb,
    '["No smoking anywhere on property", "Pool hours 8am-9pm", "Max 60 guests enforced", "No glass near pool", "Quiet hours after 9pm"]'::jsonb,
    NULL,
    'active', false
);

-- ============================================================
-- 4. Mercato Pop-Up Suite
-- ============================================================
INSERT INTO public.listings (
    id, host_id, title, description, space_type,
    address, neighborhood, city, state, zip, latitude, longitude,
    capacity, square_feet, hourly_rate, min_hours, daily_rate,
    cleaning_fee, security_deposit,
    availability_type,
    features, rules, cover_photo_url,
    status, is_featured
) VALUES (
    gen_random_uuid(),
    HOST_USER_ID,
    'Mercato Pop-Up Suite',
    'Flexible commercial suite inside Mercato, North Naples'' premier mixed-use lifestyle center. This turnkey space comes with adjustable shelving, modern fixtures, and built-in lighting. Situated between national retailers and popular restaurants, it benefits from consistent foot traffic and affluent demographics. Ideal for DTC brand pop-ups, seasonal retail, product demos, and small workshops.',
    'commercial_flex',
    '9110 Strada Pl',
    'Mercato',
    'Naples', 'FL', '34108',
    26.2370000, -81.8070000,
    30, 1200,
    18500, 4, 120000,     -- $185/hr, $1,200/day
    10000, 25000,          -- $100 cleaning, $250 deposit
    'flexible',
    '["Adjustable Shelving", "Track Lighting", "Fitting Room", "POS Counter Space", "Restroom", "A/C", "WiFi", "Shared Parking Garage", "Center Security", "ADA Accessible"]'::jsonb,
    '["Must align with Mercato tenant guidelines", "Operating hours 10am-9pm", "Signage approved by management", "No food prep without permit"]'::jsonb,
    NULL,
    'active', true
);

-- ============================================================
-- 5. Bayfront Gallery Space
-- ============================================================
INSERT INTO public.listings (
    id, host_id, title, description, space_type,
    address, neighborhood, city, state, zip, latitude, longitude,
    capacity, square_feet, hourly_rate, min_hours, daily_rate,
    cleaning_fee, security_deposit,
    availability_type,
    features, rules, cover_photo_url,
    status, is_featured
) VALUES (
    gen_random_uuid(),
    HOST_USER_ID,
    'Bayfront Gallery Space',
    'Bright, open gallery space in the Bayfront district with exposed brick walls, soaring ceilings, and natural light from skylights. The white-walled interior provides a blank canvas for art exhibitions, photography, and creative events. Located near Bayfront and Tin City, the space has easy waterfront access and ample nearby parking. Perfect for art shows, private viewings, creative workshops, and launch events.',
    'gallery_cultural',
    '801 Bayfront Dr',
    'Bayfront',
    'Naples', 'FL', '34102',
    26.1430000, -81.7900000,
    50, 2000,
    20000, 4, 135000,     -- $200/hr, $1,350/day
    12500, 40000,          -- $125 cleaning, $400 deposit
    'year_round',
    '["Gallery Walls", "Track Lighting", "Skylights", "Exposed Brick", "High Ceilings", "Loading Dock", "Climate Controlled", "WiFi", "Restrooms", "Street Parking"]'::jsonb,
    '["No nails or screws in walls - use gallery hanging system", "Artwork must be insured", "Food and drink in designated areas only", "Hours 8am-11pm"]'::jsonb,
    NULL,
    'active', false
);

-- ============================================================
-- 6. Port Royal Manor
-- ============================================================
INSERT INTO public.listings (
    id, host_id, title, description, space_type,
    address, neighborhood, city, state, zip, latitude, longitude,
    capacity, square_feet, hourly_rate, min_hours, daily_rate,
    cleaning_fee, security_deposit,
    availability_type, available_from, available_to,
    features, rules, cover_photo_url,
    status, is_featured
) VALUES (
    gen_random_uuid(),
    HOST_USER_ID,
    'Port Royal Manor',
    'Extraordinary estate in Naples'' most exclusive enclave, Port Royal. This sprawling property features 8,000 square feet of indoor-outdoor living with a grand foyer, ballroom-sized living areas, and a resort-style outdoor entertaining complex. The grounds include a vanishing-edge pool, putting green, outdoor kitchen, and 200 feet of waterfront with a private dock. Suitable for the most prestigious events: galas, corporate summits, luxury brand activations, and milestone celebrations.',
    'outdoor_estate',
    '3600 Gordon Dr',
    'Port Royal',
    'Naples', 'FL', '34102',
    26.1100000, -81.7850000,
    150, 8000,
    75000, 4, 500000,     -- $750/hr, $5,000/day
    75000, 250000,         -- $750 cleaning, $2,500 deposit
    'seasonal', '2026-05-01', '2026-09-30',
    '["Vanishing-Edge Pool", "Private Dock", "Outdoor Kitchen", "Putting Green", "Ballroom Space", "Grand Foyer", "Catering Kitchen", "Valet Circle", "Generator Backup", "Full A/V System", "Waterfront 200ft", "WiFi", "Elevator"]'::jsonb,
    '["Mandatory security detail for 75+ guests", "All vendors must be pre-approved", "No drones without written permission", "Strict noise ordinance compliance", "Valet required for 50+ guests", "Event coordinator must be on-site"]'::jsonb,
    NULL,
    'active', true
);

END $$;
