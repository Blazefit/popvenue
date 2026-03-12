-- PopVenue Naples - Storage Buckets & Policies
-- Run after 001-schema.sql
-- Creates Supabase Storage buckets for listing photos and user avatars

-- ============================================================
-- CREATE STORAGE BUCKETS
-- ============================================================

-- Listing photos bucket (public access for viewing)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'listing-photos',
    'listing-photos',
    true,
    10485760,  -- 10MB max file size
    ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/heic']
);

-- User avatars bucket (public access for viewing)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'avatars',
    'avatars',
    true,
    5242880,  -- 5MB max file size
    ARRAY['image/jpeg', 'image/png', 'image/webp']
);

-- ============================================================
-- LISTING PHOTOS POLICIES
-- ============================================================

-- Anyone can view listing photos (public bucket)
CREATE POLICY "listing_photos_select_public"
    ON storage.objects FOR SELECT
    USING (bucket_id = 'listing-photos');

-- Authenticated hosts can upload photos to their own folder
-- Folder structure: listing-photos/{user_id}/{listing_id}/{filename}
CREATE POLICY "listing_photos_insert_host"
    ON storage.objects FOR INSERT
    WITH CHECK (
        bucket_id = 'listing-photos'
        AND auth.uid() IS NOT NULL
        AND (storage.foldername(name))[1] = auth.uid()::text
    );

-- Hosts can update/replace their own photos
CREATE POLICY "listing_photos_update_host"
    ON storage.objects FOR UPDATE
    USING (
        bucket_id = 'listing-photos'
        AND (storage.foldername(name))[1] = auth.uid()::text
    )
    WITH CHECK (
        bucket_id = 'listing-photos'
        AND (storage.foldername(name))[1] = auth.uid()::text
    );

-- Hosts can delete their own photos
CREATE POLICY "listing_photos_delete_host"
    ON storage.objects FOR DELETE
    USING (
        bucket_id = 'listing-photos'
        AND (storage.foldername(name))[1] = auth.uid()::text
    );

-- ============================================================
-- AVATAR POLICIES
-- ============================================================

-- Anyone can view avatars (public bucket)
CREATE POLICY "avatars_select_public"
    ON storage.objects FOR SELECT
    USING (bucket_id = 'avatars');

-- Users can upload their own avatar
-- Folder structure: avatars/{user_id}/{filename}
CREATE POLICY "avatars_insert_own"
    ON storage.objects FOR INSERT
    WITH CHECK (
        bucket_id = 'avatars'
        AND auth.uid() IS NOT NULL
        AND (storage.foldername(name))[1] = auth.uid()::text
    );

-- Users can update their own avatar
CREATE POLICY "avatars_update_own"
    ON storage.objects FOR UPDATE
    USING (
        bucket_id = 'avatars'
        AND (storage.foldername(name))[1] = auth.uid()::text
    )
    WITH CHECK (
        bucket_id = 'avatars'
        AND (storage.foldername(name))[1] = auth.uid()::text
    );

-- Users can delete their own avatar
CREATE POLICY "avatars_delete_own"
    ON storage.objects FOR DELETE
    USING (
        bucket_id = 'avatars'
        AND (storage.foldername(name))[1] = auth.uid()::text
    );
