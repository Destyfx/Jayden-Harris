import { supabase } from '@/lib/supabase';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { format } from 'date-fns';
import { ExternalLink } from 'lucide-react';
import Link from 'next/link';

export const revalidate = 0; // Disable cache to get fresh stats

export default async function AnalyticsPage() {
  if (!supabase) {
    return (
      <div className="text-center p-12 text-stone-500">
        Supabase is not configured. Add your keys to view analytics.
      </div>
    );
  }

  const { data: assets, error } = await supabase
    .from('assets')
    .select(`
      id, 
      slug, 
      brand_name, 
      design_name, 
      created_at,
      analytics (
        id, event_type, created_at, device_type
      )
    `)
    .order('created_at', { ascending: false });

  if (error) {
    return <div className="text-red-500 p-8">Failed to load analytics: {error.message}</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-display font-medium mb-1 text-stone-900">Delivery Analytics</h2>
        <p className="text-stone-500">Track views and downloads across all generated links.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {assets?.map((asset: any) => {
          const views = asset.analytics.filter((a: any) => a.event_type === 'view');
          const downloads = asset.analytics.filter((a: any) => a.event_type === 'download');
          
          return (
            <Card key={asset.id} className="shadow-xs border-stone-200 hover:border-stone-300 transition-colors">
              <CardHeader className="pb-3 border-b border-stone-100">
                <CardTitle className="text-lg font-medium tracking-tight">
                  {asset.brand_name}
                </CardTitle>
                <CardDescription className="flex items-center justify-between">
                  <span>{asset.design_name}</span>
                  <Link href={`/${asset.slug}`} target="_blank" className="text-blue-600 hover:text-blue-800 flex items-center gap-1">
                    <span className="sr-only">Open</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-4 pb-4 bg-stone-50/30">
                <div className="grid grid-cols-2 gap-4 text-center">
                   <div>
                     <div className="text-2xl font-semibold text-stone-900">{views.length}</div>
                     <div className="text-xs uppercase tracking-wider text-stone-500 mt-1 font-mono">Views</div>
                   </div>
                   <div>
                     <div className="text-2xl font-semibold text-stone-900">{downloads.length}</div>
                     <div className="text-xs uppercase tracking-wider text-stone-500 mt-1 font-mono">Downloads</div>
                   </div>
                </div>
              </CardContent>
              <div className="px-6 py-3 bg-stone-50 border-t border-stone-100 rounded-b-xl text-xs text-stone-400 font-mono flex items-center justify-between">
                 <span>Created {format(new Date(asset.created_at), 'MMM d, yyyy')}</span>
                 <span className="truncate max-w-[100px]" title={`/${asset.slug}`}>/{asset.slug}</span>
              </div>
            </Card>
          );
        })}
        {assets?.length === 0 && (
          <div className="col-span-full p-12 text-center text-stone-500 border border-dashed rounded-xl border-stone-200">
            No delivery links have been generated yet.
          </div>
        )}
      </div>
    </div>
  );
}
