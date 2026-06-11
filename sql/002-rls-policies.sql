-- PopVenue Naples - Row Level Security Policies
-- Run after 001-schema.sql
-- Enables RLS on all tables and defines access policies

-- ============================================================
-- ENABLE RLS ON ALL TABLES
-- ============================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.listing_availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- PROFILES POLICIES
-- ============================================================

-- Users can only read their OWN full profile row (which includes email, phone
-- and stripe_* columns). Marketplace-facing display fields are served via the
-- sanitized public.public_profiles view defined in 007-security-remediation.sql.
-- NEVER make this policy USING (true) -- that leaks PII to anon clients.
CREATE POLICY "profiles_select_own"
    ON public.profiles FOR SELECT
    USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "profiles_update_own"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);

-- Profile creation is handled by the trigger, but allow self-insert as fallback
CREATE POLICY "profiles_insert_own"
    ON public.profiles FOR INSERT
    WITH CHECK (auth.uid() = id);

-- ============================================================
-- LISTINGS POLICIES
-- ============================================================

-- Anyone can view active listings; hosts can view all their own
CREATE POLICY "listings_select_public"
    ON public.listings FOR SELECT
    USING (
        status = 'active'
        OR host_id = auth.uid()
    );

-- Authenticated hosts can create listings
CREATE POLICY "listings_insert_host"
    ON public.listings FOR INSERT
    WITH CHECK (
        auth.uid() = host_id
        AND auth.uid() IS NOT NULL
    );

-- Hosts can update their own listings
CREATE POLICY "listings_update_own"
    ON public.listings FOR UPDATE
    USING (auth.uid() = host_id)
    WITH CHECK (auth.uid() = host_id);

-- Hosts can delete their own listings
CREATE POLICY "listings_delete_own"
    ON public.listings FOR DELETE
    USING (auth.uid() = host_id);

-- ============================================================
-- LISTING AVAILABILITY POLICIES
-- ============================================================

-- Anyone can read availability (needed to show calendar)
CREATE POLICY "availability_select_public"
    ON public.listing_availability FOR SELECT
    USING (true);

-- Hosts can insert blocked dates for their own listings
CREATE POLICY "availability_insert_host"
    ON public.listing_availability FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.listings
            WHERE id = listing_id
            AND host_id = auth.uid()
        )
    );

-- Hosts can update blocked dates for their own listings
CREATE POLICY "availability_update_host"
    ON public.listing_availability FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM public.listings
            WHERE id = listing_id
            AND host_id = auth.uid()
        )
    )
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.listings
            WHERE id = listing_id
            AND host_id = auth.uid()
        )
    );

-- Hosts can delete blocked dates for their own listings
CREATE POLICY "availability_delete_host"
    ON public.listing_availability FOR DELETE
    USING (
        EXISTS (
            SELECT 1 FROM public.listings
            WHERE id = listing_id
            AND host_id = auth.uid()
        )
    );

-- ============================================================
-- BOOKINGS POLICIES
-- ============================================================

-- Renters and hosts can view bookings they are party to
CREATE POLICY "bookings_select_parties"
    ON public.bookings FOR SELECT
    USING (
        auth.uid() = renter_id
        OR auth.uid() = host_id
    );

-- NOTE: There are intentionally NO direct INSERT or UPDATE policies on
-- bookings. Creating a booking and changing its status both flow through the
-- SECURITY DEFINER RPCs create_booking_request() / set_booking_status()
-- defined in 007-security-remediation.sql, which recompute all monetary fields
-- from the canonical listing row and restrict status transitions by role.
-- A previous version exposed broad bookings_insert_renter / bookings_update_parties
-- policies that let renters write arbitrary total_price / host_payout / status
-- values -- do NOT reintroduce them.

-- ============================================================
-- REVIEWS POLICIES
-- ============================================================

-- Anyone can read reviews (public marketplace)
CREATE POLICY "reviews_select_public"
    ON public.reviews FOR SELECT
    USING (true);

-- Reviewer can create a review (must be the renter on the booking)
CREATE POLICY "reviews_insert_reviewer"
    ON public.reviews FOR INSERT
    WITH CHECK (
        auth.uid() = reviewer_id
        AND EXISTS (
            SELECT 1 FROM public.bookings
            WHERE id = booking_id
            AND renter_id = auth.uid()
            AND status = 'completed'
        )
    );

-- Host can update review (to add host_response only)
CREATE POLICY "reviews_update_host_response"
    ON public.reviews FOR UPDATE
    USING (auth.uid() = host_id)
    WITH CHECK (auth.uid() = host_id);

-- ============================================================
-- MESSAGES POLICIES
-- ============================================================

-- Users can see messages they sent or received
CREATE POLICY "messages_select_parties"
    ON public.messages FOR SELECT
    USING (
        auth.uid() = sender_id
        OR auth.uid() = recipient_id
    );

-- Authenticated users can send messages
CREATE POLICY "messages_insert_authenticated"
    ON public.messages FOR INSERT
    WITH CHECK (
        auth.uid() = sender_id
        AND auth.uid() IS NOT NULL
    );

-- Recipients can mark messages as read (update read_at)
CREATE POLICY "messages_update_recipient"
    ON public.messages FOR UPDATE
    USING (auth.uid() = recipient_id)
    WITH CHECK (auth.uid() = recipient_id);

-- ============================================================
-- FAVORITES POLICIES
-- ============================================================

-- Users can see their own favorites
CREATE POLICY "favorites_select_own"
    ON public.favorites FOR SELECT
    USING (auth.uid() = user_id);

-- Authenticated users can add favorites
CREATE POLICY "favorites_insert_own"
    ON public.favorites FOR INSERT
    WITH CHECK (
        auth.uid() = user_id
        AND auth.uid() IS NOT NULL
    );

-- Users can remove their own favorites
CREATE POLICY "favorites_delete_own"
    ON public.favorites FOR DELETE
    USING (auth.uid() = user_id);
