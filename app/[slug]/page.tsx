import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import DeliveryClient from './delivery-client';
import { Metadata } from 'next';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  
  if (!supabase) {
    return { title: 'Not Configured' };
  }

  const { data } = await supabase
    .from('assets')
    .select('brand_name, design_name')
    .eq('slug', slug)
    .single();

  if (!data) {
    return { title: 'Not Found' };
  }

  return {
    title: `A Creative Concept For ${data.brand_name} | Ezey Arc`,
    description: `A personalized creative presentation prepared specifically for ${data.brand_name}.`,
  };
}

export default async function DeliveryPage({ params }: Props) {
  const { slug } = await params;

  if (!supabase) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50 text-stone-900 font-sans p-6 text-center">
        <div className="max-w-md">
          <h1 className="font-display text-2xl font-semibold mb-2">Supabase Not Configured</h1>
          <p className="text-stone-500">Please provide NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your environment variables to view dynamic pages.</p>
        </div>
      </div>
    );
  }

  const { data, error } = await supabase
    .from('assets')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error || !data) {
    notFound();
  }

  return <DeliveryClient asset={data} />;
}
