import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Initialize the Supabase client conditionally so it doesn't crash if variables are missing
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;

export type AssetRecord = {
  id: string;
  created_at: string;
  slug: string;
  brand_name: string;
  design_name: string;
  industry: string;
  contact_person: string;
  problem_observed: string;
  why_we_created_this: string;
  design_purpose: string;
  outreach_message: string;
  agency_name: string;
  sub_brand: string;
  website_link: string;
  whatsapp_link: string;
  instagram_link: string;
  country: string;
  asset_url: string;
};

export type AnalyticsRecord = {
  id: string;
  created_at: string;
  asset_id: string;
  event_type: 'view' | 'download';
  device_type: string;
};
