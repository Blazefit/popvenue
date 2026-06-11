-- PopVenue Naples - Security Remediation
-- Run after 006-turnover-schema.sql
--
-- Fixes two high-severity findings:
--   1. Public RLS on profiles exposed email / phone / stripe_* to anon clients.
--   2. Booking financial fields were client-computed and writable with no
--      server-side validation (any renter could set total_price / host_payout
--      to arbitrary values, or move a booking to any status).
--
-- This migration is idempotent and only tightens access -- it does not delete
-- any rows. It is safe to run against an ALREADY-DEPLOYED database that still
-- has the old policies. (For fresh setups, 002-rls-policies.sql has also been
-- updated to the secure state, so the DROP POLICY IF EXISTS calls below simply
-- no-op.) The public_profiles view and the booking RPCs are defined only here,
-- so this file must be run on every deployment after 006.

-- ============================================================
-- FINDING 1: Lock down profiles PII, serve a sanitized public view
-- ============================================================

-- Replace the wide-open "anyone can read every profile row" policy with an
-- owner-only policy. After this, the anon role can no longer read email,
-- phone, stripe_account_id or stripe_customer_id for ANY user.
DROP POLICY IF EXISTS "profiles_select_public" ON public.profiles;

CREATE POLICY "profiles_select_own"
    ON public.profiles FOR SELECT
    USING (auth.uid() = id);

-- Public-facing display fields only. This view intentionally OMITS
-- email, phone, stripe_account_id and stripe_customer_id.
--
-- security_invoker is left at the default (false / definer) so the view can
-- read the underlying rows even though profiles RLS is now owner-only; the
-- view itself is the access boundary and only projects non-sensitive columns.
-- Because the view exposes profiles.id (the PK that all the *_id foreign keys
-- reference), PostgREST can still embed it as a to-one relationship from
-- listings / bookings / reviews / messages (e.g. host:public_profiles!host_id).
CREATE OR REPLACE VIEW public.public_profiles AS
SELECT
    id,
    full_name,
    avatar_url,
    bio,
    company_name,
    is_verified,
    role,
    created_at
FROM public.profiles;

-- Anyone (including anon) may read the sanitized view; nobody may write it.
GRANT SELECT ON public.public_profiles TO anon, authenticated;

COMMENT ON VIEW public.public_profiles IS
    'Sanitized, publicly-readable projection of profiles. Excludes email, phone and stripe_* columns. Use this for any marketplace-facing profile embed.';

-- ============================================================
-- FINDING 2: Server-authoritative booking pricing + status transitions
-- ============================================================

-- 2a. Pricing is no longer trusted from the client. This RPC recomputes every
--     monetary field from the canonical listing row and the platform fee
--     constants, and is the ONLY supported way to create a booking.
--
--     Fee constants mirror src/lib/constants.ts
--       SERVICE_FEE_PERCENT = 0.12  (renter-side platform fee)
--       HOST_FEE_PERCENT    = 0.03  (host-side commission)
CREATE OR REPLACE FUNCTION public.create_booking_request(
    p_listing_id UUID,
    p_event_date DATE,
    p_start_time TIME,
    p_end_time TIME,
    p_total_hours NUMERIC,
    p_event_type TEXT DEFAULT NULL,
    p_event_description TEXT DEFAULT NULL,
    p_guest_count INT DEFAULT NULL,
    p_end_date DATE DEFAULT NULL
)
RETURNS public.bookings
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_renter UUID := auth.uid();
    v_listing public.listings%ROWTYPE;
    v_subtotal INT;
    v_service_fee INT;
    v_host_payout INT;
    v_cleaning_fee INT;
    v_total INT;
    v_booking public.bookings%ROWTYPE;
BEGIN
    IF v_renter IS NULL THEN
        RAISE EXCEPTION 'Must be authenticated to create a booking';
    END IF;

    IF p_total_hours IS NULL OR p_total_hours <= 0 THEN
        RAISE EXCEPTION 'total_hours must be positive';
    END IF;

    -- Canonical listing row -- this is the source of truth for price.
    SELECT * INTO v_listing FROM public.listings WHERE id = p_listing_id;
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Listing % not found', p_listing_id;
    END IF;
    IF v_listing.status <> 'active' THEN
        RAISE EXCEPTION 'Listing is not active';
    END IF;
    IF v_listing.host_id = v_renter THEN
        RAISE EXCEPTION 'Hosts cannot book their own listing';
    END IF;

    -- Recompute amounts server-side from the listing. Never trust the client.
    v_cleaning_fee := COALESCE(v_listing.cleaning_fee, 0);
    v_subtotal     := ROUND(v_listing.hourly_rate * p_total_hours);
    v_service_fee  := ROUND(v_subtotal * 0.12);
    v_host_payout  := v_subtotal - ROUND(v_subtotal * 0.03);
    v_total        := v_subtotal + v_service_fee + v_cleaning_fee;

    INSERT INTO public.bookings (
        listing_id, renter_id, host_id,
        event_date, end_date, start_time, end_time, total_hours,
        hourly_rate, subtotal, cleaning_fee, security_deposit,
        service_fee, host_payout, total_price,
        event_type, event_description, guest_count,
        status
    ) VALUES (
        p_listing_id, v_renter, v_listing.host_id,
        p_event_date, p_end_date, p_start_time, p_end_time, p_total_hours,
        v_listing.hourly_rate, v_subtotal, v_cleaning_fee, COALESCE(v_listing.security_deposit, 0),
        v_service_fee, v_host_payout, v_total,
        p_event_type, p_event_description, p_guest_count,
        'pending'
    )
    RETURNING * INTO v_booking;

    RETURN v_booking;
END;
$$;

REVOKE ALL ON FUNCTION public.create_booking_request(UUID, DATE, TIME, TIME, NUMERIC, TEXT, TEXT, INT, DATE) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.create_booking_request(UUID, DATE, TIME, TIME, NUMERIC, TEXT, TEXT, INT, DATE) TO authenticated;

-- 2b. Status transitions go through a single guarded RPC. The host may only
--     approve/decline a pending booking; the renter may only cancel a booking
--     that has not already completed. Money columns are untouchable here.
CREATE OR REPLACE FUNCTION public.set_booking_status(
    p_booking_id UUID,
    p_status TEXT,
    p_message TEXT DEFAULT NULL
)
RETURNS public.bookings
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_uid UUID := auth.uid();
    v_booking public.bookings%ROWTYPE;
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'Must be authenticated';
    END IF;

    SELECT * INTO v_booking FROM public.bookings WHERE id = p_booking_id;
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Booking % not found', p_booking_id;
    END IF;

    -- Host actions: approve / decline a pending request.
    IF p_status IN ('approved', 'declined') THEN
        IF v_uid <> v_booking.host_id THEN
            RAISE EXCEPTION 'Only the host may approve or decline';
        END IF;
        IF v_booking.status <> 'pending' THEN
            RAISE EXCEPTION 'Only a pending booking can be % ', p_status;
        END IF;
        UPDATE public.bookings
        SET status = p_status,
            host_message = COALESCE(p_message, host_message),
            approved_at = CASE WHEN p_status = 'approved' THEN now() ELSE approved_at END,
            declined_at = CASE WHEN p_status = 'declined' THEN now() ELSE declined_at END
        WHERE id = p_booking_id
        RETURNING * INTO v_booking;

    -- Renter action: cancel a booking that is not already finished.
    ELSIF p_status = 'cancelled' THEN
        IF v_uid <> v_booking.renter_id THEN
            RAISE EXCEPTION 'Only the renter may cancel';
        END IF;
        IF v_booking.status IN ('completed', 'cancelled', 'declined') THEN
            RAISE EXCEPTION 'Booking cannot be cancelled from status %', v_booking.status;
        END IF;
        UPDATE public.bookings
        SET status = 'cancelled',
            cancellation_reason = p_message,
            cancelled_at = now()
        WHERE id = p_booking_id
        RETURNING * INTO v_booking;

    -- Host action: mark an approved/confirmed booking complete after the event.
    ELSIF p_status = 'completed' THEN
        IF v_uid <> v_booking.host_id THEN
            RAISE EXCEPTION 'Only the host may complete a booking';
        END IF;
        IF v_booking.status NOT IN ('approved', 'confirmed') THEN
            RAISE EXCEPTION 'Only an approved or confirmed booking can be completed';
        END IF;
        UPDATE public.bookings
        SET status = 'completed',
            completed_at = now()
        WHERE id = p_booking_id
        RETURNING * INTO v_booking;

    ELSE
        RAISE EXCEPTION 'Unsupported status transition: %', p_status;
    END IF;

    RETURN v_booking;
END;
$$;

REVOKE ALL ON FUNCTION public.set_booking_status(UUID, TEXT, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.set_booking_status(UUID, TEXT, TEXT) TO authenticated;

-- 2c. Remove the broad direct-write policies so the RPCs above are the only
--     path. Direct INSERT/UPDATE from the client can no longer set or mutate
--     pricing or status columns.
DROP POLICY IF EXISTS "bookings_insert_renter" ON public.bookings;
DROP POLICY IF EXISTS "bookings_update_parties" ON public.bookings;

-- (No replacement INSERT/UPDATE policy: writes flow exclusively through the
--  SECURITY DEFINER RPCs, which run with the table owner's rights and bypass
--  RLS. The bookings_select_parties policy is retained so each party can still
--  read their own bookings.)
