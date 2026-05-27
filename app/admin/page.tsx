'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { toast } from 'sonner';

export default function AdminPage() {
  const [isUploading, setIsUploading] = useState(false);
  const [createdUrl, setCreatedUrl] = useState<string | null>(null);

  async function handleUpload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!supabase) {
      toast.error('Supabase is not configured. Add credentials in .env');
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData(e.currentTarget);
      const brandName = formData.get('brandName') as string;
      const designName = formData.get('designName') as string;
      const country = formData.get('country') as string;
      const file = formData.get('asset') as File;

      if (!file || file.size === 0) {
        throw new Error('Please select an asset to upload.');
      }

      // 1. Generate slug
      const rawSlug = `${brandName}-${designName}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
      const slug = `${rawSlug}-${Math.floor(Math.random() * 10000)}`;

      // 2. Upload to Supabase Storage
      const fileExt = file.name.split('.').pop();
      const fileName = `${slug}.${fileExt}`;
      const { error: uploadError, data: uploadData } = await supabase.storage
        .from('assets')
        .upload(fileName, file);

      if (uploadError) throw new Error(`Upload Failed: ${uploadError.message}`);

      // 3. Get Public URL
      const { data: { publicUrl } } = supabase.storage.from('assets').getPublicUrl(fileName);

      // 4. Save to Database
      const { error: dbError } = await supabase.from('assets').insert({
        slug,
        asset_url: publicUrl,
        brand_name: brandName,
        design_name: designName,
        industry: formData.get('industry'),
        contact_person: formData.get('contactPerson'),
        problem_observed: formData.get('problemObserved'),
        why_we_created_this: formData.get('whyWeCreatedThis'),
        design_purpose: formData.get('designPurpose'),
        outreach_message: formData.get('outreachMessage'),
        agency_name: formData.get('agencyName'),
        sub_brand: formData.get('subBrand'),
        website_link: formData.get('websiteLink'),
        whatsapp_link: formData.get('whatsappLink'),
        instagram_link: formData.get('instagramLink'),
        country: country
      });

      if (dbError) throw new Error(`Database Error: ${dbError.message}`);

      toast.success('Asset uploaded successfully!');
      setCreatedUrl(`${window.location.origin}/${slug}`);
      (e.target as HTMLFormElement).reset();
    } catch (err: any) {
      toast.error(err.message || 'An error occurred.');
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div>
        <Card className="shadow-xs border-stone-200">
          <CardHeader>
            <CardTitle className="font-display font-medium text-xl">Upload Creative Asset</CardTitle>
            <CardDescription className="text-stone-500">
              Fill out the lead details to generate a custom branded delivery link.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form id="upload-form" onSubmit={handleUpload} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="brandName">Brand Name *</Label>
                  <Input id="brandName" name="brandName" required placeholder="e.g. Confy Cakes" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="designName">Design Name *</Label>
                  <Input id="designName" name="designName" required placeholder="e.g. Facebook Cover" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="asset">Upload Design File *</Label>
                <Input id="asset" name="asset" type="file" required accept="image/*,video/*,.pdf" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="country">Target Country Theme</Label>
                <select 
                  id="country" 
                  name="country" 
                  className="flex h-10 w-full items-center justify-between rounded-md border border-stone-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-stone-950 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="generic">Generic (Neutral)</option>
                  <option value="ng">Nigeria (Warm Neutrals)</option>
                  <option value="uk">UK (Cool Grayscale)</option>
                  <option value="us">USA (Soft Blue-Gray)</option>
                  <option value="ae">UAE (Luxury Dark Gold)</option>
                  <option value="ca">Canada (Clean White)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="contactPerson">Contact Person</Label>
                  <Input id="contactPerson" name="contactPerson" placeholder="e.g. Sarah" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="industry">Industry</Label>
                  <Input id="industry" name="industry" placeholder="e.g. Bakery" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="outreachMessage">Outreach Message</Label>
                <Textarea id="outreachMessage" name="outreachMessage" placeholder="Warm thoughtful message..." rows={3} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="whyWeCreatedThis">Why We Created This</Label>
                <Textarea id="whyWeCreatedThis" name="whyWeCreatedThis" placeholder="Context about branding, trust..." rows={3} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="agencyName">Agency Name</Label>
                  <Input id="agencyName" name="agencyName" placeholder="e.g. Ezey Arc" defaultValue="Ezey Arc" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subBrand">Sub Brand</Label>
                  <Input id="subBrand" name="subBrand" placeholder="e.g. Studio" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="websiteLink">Website Link</Label>
                  <Input id="websiteLink" name="websiteLink" type="url" placeholder="https://" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="whatsappLink">WhatsApp Link</Label>
                  <Input id="whatsappLink" name="whatsappLink" type="url" placeholder="https://wa.me/..." />
                </div>
              </div>
            </form>
          </CardContent>
          <CardFooter className="bg-stone-50/50 border-t border-stone-100 flex justify-between items-center py-4 rounded-b-xl">
             <Button type="submit" form="upload-form" disabled={isUploading} className="w-full sm:w-auto">
               {isUploading ? 'Uploading...' : 'Upload & Generate Link'}
             </Button>
          </CardFooter>
        </Card>
      </div>
      
      <div className="space-y-6">
        {createdUrl && (
          <Card className="shadow-xs border-green-200 bg-green-50/50">
            <CardHeader>
              <CardTitle className="text-green-800 text-lg">Link Generated Successfully</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2">
                <Input readOnly value={createdUrl} className="bg-white" />
                <Button variant="secondary" onClick={() => {
                  navigator.clipboard.writeText(createdUrl);
                  toast.success('Copied to clipboard!');
                }}>Copy</Button>
                <Button variant="outline" type="button" onClick={() => window.open(createdUrl, '_blank')}>
                  Open
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
        
        <Card className="shadow-xs border-stone-200">
          <CardHeader>
            <CardTitle className="font-display font-medium text-xl">Requirements</CardTitle>
            <CardDescription className="text-stone-500">
              Ensure you have set up your Supabase project correctly.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-stone-600">
            <p>1. Must have <code className="bg-stone-100 px-1 py-0.5 rounded">NEXT_PUBLIC_SUPABASE_URL</code> and <code className="bg-stone-100 px-1 py-0.5 rounded">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> added as secrets.</p>
            <p>2. The Supabase Storage bucket must be named <strong>assets</strong> and set to Public.</p>
            <p>3. Run the SQL schema found in <code className="bg-stone-100 px-1 py-0.5 rounded">/supabase-schema.sql</code> on your Supabase project.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
