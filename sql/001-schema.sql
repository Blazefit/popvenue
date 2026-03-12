-- PopVenue Naples - Database Schema
-- Run this first in Supabase SQL Editor
-- Creates all core tables for the marketplace

-- ============================================================
-- PROFILES (extends Supabase auth.users)
-- ============================================================
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
    email TEXT NOT NULL,
    full_name TEXT,
    phone TEXT,
    avatar_url TEXT,
    bio TEXT,
    role TEXT DEFAULT 'renter' CHECK (role IN ('host', 'renter', 'both', 'admin')),
    company_name TEXT,
    is_verified BOOLEAN DEFAULT false,
    stripe_account_id TEXT,
    stripe_customer_id TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

COMMENT ON TABLE public.profiles IS 'User profiles extending Supabase auth.users';
COMMENT ON COLUMN public.profiles.role IS 'host=venue owner, renter=event booker, both=does both, admin=platform admin';
COMMENT ON COLUMN public.profiles.stripe_account_id IS 'Stripe Connect account for hosts receiving payouts';
COMMENT ON COLUMN public.profiles.stripe_customer_id IS 'Stripe customer ID for renters making payments';

-- Auto-create profile when a new user signs up via auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name, avatar_url)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
        COALESCE(NEW.raw_user_meta_data->>'avatar_url', '')
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- LISTINGS
-- ============================================================
CREATE TABLE public.listings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    host_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    space_type TEXT NOT NULL CHECK (space_type IN (
        'luxury_home',
        'vacant_retail',
        'outdoor_estate',
        'commercial_flex',
        'restaurant_offhours',
        'gallery_cultural'
    )),
    address TEXT NOT NULL,
    neighborhood TEXT,
    city TEXT DEFAULT 'Naples',
    state TEXT DEFAULT 'FL',
    zip TEXT,
    latitude NUMERIC(10, 7),
    longitude NUMERIC(10, 7),
    capacity INT,
    square_feet INT,
    hourly_rate INT NOT NULL,          -- stored in cents
    min_hours INT DEFAULT 4,
    daily_rate INT,                     -- stored in cents
    cleaning_fee INT DEFAULT 0,        -- stored in cents
    security_deposit INT DEFAULT 0,    -- stored in cents
    availability_type TEXT DEFAULT 'flexible' CHECK (availability_type IN (
        'year_round',
        'seasonal',
        'flexible'
    )),
    available_from DATE,
    available_to DATE,
    features JSONB DEFAULT '[]'::jsonb,
    rules JSONB DEFAULT '[]'::jsonb,
    photos JSONB DEFAULT '[]'::jsonb,
    cover_photo_url TEXT,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'paused', 'archived')),
    is_featured BOOLEAN DEFAULT false,
    view_count INT DEFAULT 0,
    booking_count INT DEFAULT 0,
    avg_rating NUMERIC(2, 1) DEFAULT 0,
    review_count INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

COMMENT ON TABLE public.listings IS 'Venue listings posted by hosts';
COMMENT ON COLUMN public.listings.hourly_rate IS 'Price per hour in cents (e.g. 45000 = $450.00)';
COMMENT ON COLUMN public.listings.features IS 'JSON array of feature strings, e.g. ["WiFi","Kitchen","Parking"]';
COMMENT ON COLUMN public.listings.photos IS 'JSON array of photo URLs';

-- Indexes for common query patterns
CREATE INDEX idx_listings_host_id ON public.listings(host_id);
CREATE INDEX idx_listings_status ON public.listings(status);
CREATE INDEX idx_listings_space_type ON public.listings(space_type);
CREATE INDEX idx_listings_neighborhood ON public.listings(neighborhood);
CREATE INDEX idx_listings_hourly_rate ON public.listings(hourly_rate);
CREATE INDEX idx_listings_capacity ON public.listings(capacity);
CREATE INDEX idx_listings_featured ON public.listings(is_featured) WHERE is_featured = true;
CREATE INDEX idx_listings_location ON public.listings(latitude, longitude);

-- ============================================================
-- LISTING AVAILABILITY (blocked dates)
-- ============================================================
CREATE TABLE public.listing_availability (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    listing_id UUID NOT NULL REFERENCES public.listings(id) ON DELETE CASCADE,
    blocked_date DATE NOT NULL,
    reason TEXT,
    booking_id UUID,
    created_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (listing_id, blocked_date)
);

COMMENT ON TABLE public.listing_availability IS 'Dates when a listing is unavailable (booked or manually blocked)';

CREATE INDEX idx_listing_availability_listing ON public.listing_availability(listing_id);
CREATE INDEX idx_listing_availability_date ON public.listing_availability(blocked_date);

-- ============================================================
-- BOOKINGS
-- ============================================================
CREATE TABLE public.bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    listing_id UUID NOT NULL REFERENCES public.listings(id) ON DELETE CASCADE,
    renter_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    host_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    event_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    total_hours NUMERIC(4, 1) NOT NULL,
    end_date DATE,                      -- for multi-day bookings
    -- Pricing (all in cents)
    hourly_rate INT NOT NULL,
    subtotal INT NOT NULL,
    cleaning_fee INT DEFAULT 0,
    security_deposit INT DEFAULT 0,
    service_fee INT DEFAULT 0,          -- platform fee charged to renter
    host_payout INT DEFAULT 0,          -- amount paid out to host
    total_price INT NOT NULL,
    -- Event details
    event_type TEXT,
    event_description TEXT,
    guest_count INT,
    -- Status tracking
    status TEXT DEFAULT 'pending' CHECK (status IN (
        'pending',
        'approved',
        'declined',
        'confirmed',
        'cancelled',
        'completed',
        'disputed'
    )),
    host_message TEXT,
    cancellation_reason TEXT,
    -- Stripe
    stripe_payment_intent_id TEXT,
    stripe_transfer_id TEXT,
    -- Timestamps
    paid_at TIMESTAMPTZ,
    approved_at TIMESTAMPTZ,
    declined_at TIMESTAMPTZ,
    cancelled_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

COMMENT ON TABLE public.bookings IS 'Booking requests and confirmed reservations';
COMMENT ON COLUMN public.bookings.subtotal IS 'hourly_rate * total_hours in cents';
COMMENT ON COLUMN public.bookings.service_fee IS 'Platform fee (e.g. 12% of subtotal) charged to renter';
COMMENT ON COLUMN public.bookings.host_payout IS 'Amount transferred to host after platform commission';

CREATE INDEX idx_bookings_listing ON public.bookings(listing_id);
CREATE INDEX idx_bookings_renter ON public.bookings(renter_id);
CREATE INDEX idx_bookings_host ON public.bookings(host_id);
CREATE INDEX idx_bookings_status ON public.bookings(status);
CREATE INDEX idx_bookings_event_date ON public.bookings(event_date);

-- ============================================================
-- REVIEWS
-- ============================================================
CREATE TABLE public.reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID NOT NULL UNIQUE REFERENCES public.bookings(id) ON DELETE CASCADE,
    listing_id UUID NOT NULL REFERENCES public.listings(id) ON DELETE CASCADE,
    reviewer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    host_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title TEXT,
    body TEXT,
    host_response TEXT,
    host_responded_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now()
);

COMMENT ON TABLE public.reviews IS 'Reviews left by renters after completed bookings';

CREATE INDEX idx_reviews_listing ON public.reviews(listing_id);
CREATE INDEX idx_reviews_reviewer ON public.reviews(reviewer_id);
CREATE INDEX idx_reviews_host ON public.reviews(host_id);

-- ============================================================
-- MESSAGES
-- ============================================================
CREATE TABLE public.messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    recipient_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    body TEXT NOT NULL,
    read_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now()
);

COMMENT ON TABLE public.messages IS 'Direct messages between hosts and renters, optionally tied to a booking';

CREATE INDEX idx_messages_booking ON public.messages(booking_id);
CREATE INDEX idx_messages_sender ON public.messages(sender_id);
CREATE INDEX idx_messages_recipient ON public.messages(recipient_id);
CREATE INDEX idx_messages_unread ON public.messages(recipient_id, read_at) WHERE read_at IS NULL;

-- ============================================================
-- FAVORITES
-- ============================================================
CREATE TABLE public.favorites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    listing_id UUID NOT NULL REFERENCES public.listings(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (user_id, listing_id)
);

COMMENT ON TABLE public.favorites IS 'Saved/favorited listings by users';

CREATE INDEX idx_favorites_user ON public.favorites(user_id);
CREATE INDEX idx_favorites_listing ON public.favorites(listing_id);
