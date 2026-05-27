-- Supabase Database Schema 
-- Run this in your Supabase SQL Editor

CREATE TABLE public.assets (
    id uuid NOT NULL DEFAULT extensions.uuid_generate_v4(),
    created_at timestamp with time zone NULL DEFAULT now(),
    slug text NOT NULL,
    brand_name text NOT NULL,
    design_name text NOT NULL,
    industry text NULL,
    contact_person text NULL,
    problem_observed text NULL,
    why_we_created_this text NULL,
    design_purpose text NULL,
    outreach_message text NULL,
    agency_name text NULL,
    sub_brand text NULL,
    website_link text NULL,
    whatsapp_link text NULL,
    instagram_link text NULL,
    country text NULL,
    asset_url text NOT NULL,
    CONSTRAINT assets_pkey PRIMARY KEY (id),
    CONSTRAINT assets_slug_key UNIQUE (slug)
);

CREATE TABLE public.analytics (
    id uuid NOT NULL DEFAULT extensions.uuid_generate_v4(),
    created_at timestamp with time zone NULL DEFAULT now(),
    asset_id uuid NOT NULL,
    event_type text NOT NULL,
    device_type text NULL,
    CONSTRAINT analytics_pkey PRIMARY KEY (id),
    CONSTRAINT analytics_asset_id_fkey FOREIGN KEY (asset_id) REFERENCES public.assets (id) ON DELETE CASCADE
);

-- Enable RLS (Optional, can be left disabled for quick prototyping, or configured as follows)
ALTER TABLE public.assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics ENABLE ROW LEVEL SECURITY;

-- Allow public read access to assets for the delivery page
CREATE POLICY "Public Read Access" ON public.assets FOR SELECT USING (true);

-- Allow public insert to analytics
CREATE POLICY "Public Insert Analytics" ON public.analytics FOR INSERT WITH CHECK (true);

-- Allow admin full access to assets and analytics (assuming admin auth is set up)
CREATE POLICY "Admin Full Access Assets" ON public.assets FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin Full Access Analytics" ON public.analytics FOR ALL USING (auth.role() = 'authenticated');

-- Storage Bucket setup
-- 1. Create a bucket named "assets" in Supabase Storage.
-- 2. Make it public.
-- 3. Run the following policies to allow admin upload:
CREATE POLICY "Authenticated users can upload" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'assets');
CREATE POLICY "Anyone can view assets" ON storage.objects FOR SELECT USING (bucket_id = 'assets');
