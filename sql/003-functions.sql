-- PopVenue Naples - Database Functions & Triggers
-- Run after 001-schema.sql and 002-rls-policies.sql

-- ============================================================
-- UPDATE TIMESTAMPS TRIGGER
-- Automatically sets updated_at on row modification
-- ============================================================
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to profiles
CREATE TRIGGER set_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at();

-- Apply to listings
CREATE TRIGGER set_listings_updated_at
    BEFORE UPDATE ON public.listings
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at();

-- Apply to bookings
CREATE TRIGGER set_bookings_updated_at
    BEFORE UPDATE ON public.bookings
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at();

-- ============================================================
-- UPDATE LISTING REVIEW STATS
-- Recalculates avg_rating and review_count when a review
-- is inserted for a listing
-- ============================================================
CREATE OR REPLACE FUNCTION public.update_listing_review_stats()
RETURNS TRIGGER AS $$
DECLARE
    new_avg NUMERIC(2, 1);
    new_count INT;
BEGIN
    SELECT
        ROUND(AVG(rating)::numeric, 1),
        COUNT(*)
    INTO new_avg, new_count
    FROM public.reviews
    WHERE listing_id = NEW.listing_id;

    UPDATE public.listings
    SET
        avg_rating = COALESCE(new_avg, 0),
        review_count = COALESCE(new_count, 0)
    WHERE id = NEW.listing_id;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_review_inserted
    AFTER INSERT ON public.reviews
    FOR EACH ROW
    EXECUTE FUNCTION public.update_listing_review_stats();

-- Also recalculate if a review is deleted
CREATE OR REPLACE FUNCTION public.update_listing_review_stats_on_delete()
RETURNS TRIGGER AS $$
DECLARE
    new_avg NUMERIC(2, 1);
    new_count INT;
BEGIN
    SELECT
        ROUND(AVG(rating)::numeric, 1),
        COUNT(*)
    INTO new_avg, new_count
    FROM public.reviews
    WHERE listing_id = OLD.listing_id;

    UPDATE public.listings
    SET
        avg_rating = COALESCE(new_avg, 0),
        review_count = COALESCE(new_count, 0)
    WHERE id = OLD.listing_id;

    RETURN OLD;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_review_deleted
    AFTER DELETE ON public.reviews
    FOR EACH ROW
    EXECUTE FUNCTION public.update_listing_review_stats_on_delete();

-- ============================================================
-- UPDATE LISTING BOOKING COUNT
-- Increments booking_count when a booking status changes
-- to 'completed'
-- ============================================================
CREATE OR REPLACE FUNCTION public.update_listing_booking_count()
RETURNS TRIGGER AS $$
BEGIN
    -- Only fire when status changes to 'completed'
    IF NEW.status = 'completed' AND (OLD.status IS NULL OR OLD.status != 'completed') THEN
        UPDATE public.listings
        SET booking_count = booking_count + 1
        WHERE id = NEW.listing_id;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_booking_completed
    AFTER UPDATE ON public.bookings
    FOR EACH ROW
    EXECUTE FUNCTION public.update_listing_booking_count();

-- ============================================================
-- BLOCK DATES ON BOOKING APPROVAL
-- When a booking is approved, insert listing_availability rows
-- for the booked date(s). When cancelled, remove them.
-- ============================================================
CREATE OR REPLACE FUNCTION public.block_dates_on_booking_approval()
RETURNS TRIGGER AS $$
DECLARE
    current_date_iter DATE;
    last_date DATE;
BEGIN
    -- When booking is approved, block the dates
    IF NEW.status = 'approved' AND (OLD.status IS NULL OR OLD.status != 'approved') THEN
        -- Determine last date (end_date for multi-day, event_date for single day)
        last_date := COALESCE(NEW.end_date, NEW.event_date);
        current_date_iter := NEW.event_date;

        -- Insert a blocked date for each day of the booking
        WHILE current_date_iter <= last_date LOOP
            INSERT INTO public.listing_availability (listing_id, blocked_date, reason, booking_id)
            VALUES (NEW.listing_id, current_date_iter, 'booked', NEW.id)
            ON CONFLICT (listing_id, blocked_date) DO NOTHING;

            current_date_iter := current_date_iter + INTERVAL '1 day';
        END LOOP;
    END IF;

    -- When booking is cancelled or declined, unblock the dates
    IF NEW.status IN ('cancelled', 'declined') AND OLD.status IN ('approved', 'confirmed', 'pending') THEN
        DELETE FROM public.listing_availability
        WHERE booking_id = NEW.id;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_booking_status_change
    AFTER UPDATE ON public.bookings
    FOR EACH ROW
    EXECUTE FUNCTION public.block_dates_on_booking_approval();

-- ============================================================
-- INCREMENT VIEW COUNT (callable from client)
-- ============================================================
CREATE OR REPLACE FUNCTION public.increment_listing_views(listing_uuid UUID)
RETURNS VOID AS $$
BEGIN
    UPDATE public.listings
    SET view_count = view_count + 1
    WHERE id = listing_uuid;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
