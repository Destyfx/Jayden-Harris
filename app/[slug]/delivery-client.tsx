'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { AssetRecord } from '@/lib/supabase';
import Image from 'next/image';
import { Download, Globe, Instagram, MessageCircle, ArrowRight } from 'lucide-react';

const THEMES: Record<string, { bg: string, text: string, textMuted: string, card: string, accent: string, border: string }> = {
  ng: { bg: 'bg-[#FAFAF9]', text: 'text-[#292524]', textMuted: 'text-[#78716C]', card: 'bg-white', accent: 'bg-[#78350F] text-white', border: 'border-[#F5F5F4]' },
  uk: { bg: 'bg-[#F8FAFC]', text: 'text-[#0F172A]', textMuted: 'text-[#64748B]', card: 'bg-white', accent: 'bg-[#0F172A] text-white', border: 'border-[#F1F5F9]' },
  us: { bg: 'bg-[#F0F9FF]', text: 'text-[#0C4A6E]', textMuted: 'text-[#0284C7]', card: 'bg-white', accent: 'bg-[#0284C7] text-white', border: 'border-[#E0F2FE]' },
  ae: { bg: 'bg-[#0A0A0A]', text: 'text-[#FAFAF9]', textMuted: 'text-[#A8A29E]', card: 'bg-[#171717]', accent: 'bg-[#D97706] text-black font-semibold', border: 'border-[#262626]' },
  ca: { bg: 'bg-[#FFFFFF]', text: 'text-[#18181B]', textMuted: 'text-[#71717A]', card: 'bg-[#FAFAFA]', accent: 'bg-[#18181B] text-white', border: 'border-[#F4F4F5]' },
  generic: { bg: 'bg-[#FAFAFA]', text: 'text-[#171717]', textMuted: 'text-[#737373]', card: 'bg-white', accent: 'bg-[#171717] text-white', border: 'border-[#E5E5E5]' },
};

export default function DeliveryClient({ asset }: { asset: AssetRecord }) {
  const [hasTrackedView, setHasTrackedView] = useState(false);
  const theme = THEMES[asset.country] || THEMES.generic;

  useEffect(() => {
    if (!hasTrackedView) {
      setHasTrackedView(true);
      fetch('/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          assetId: asset.id, 
          eventType: 'view',
          deviceType: window.innerWidth < 768 ? 'mobile' : 'desktop'
        })
      }).catch(console.error);
    }
  }, [asset.id, hasTrackedView]);

  const handleDownload = async () => {
    try {
      await fetch('/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          assetId: asset.id, 
          eventType: 'download',
          deviceType: window.innerWidth < 768 ? 'mobile' : 'desktop'
        })
      });
    } catch (e) {
      console.error(e);
    }
    // Simple download logic (open in new tab for them to save)
    window.open(asset.asset_url, '_blank');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className={`min-h-screen ${theme.bg} ${theme.text} font-sans selection:bg-stone-200/40 transition-colors duration-1000`}>
      <motion.main 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto px-6 py-16 sm:py-24"
      >
        {/* HERO SECTION */}
        <motion.section variants={itemVariants} className="mb-16 text-center max-w-2xl mx-auto">
          {asset.contact_person && (
             <div className={`text-sm mb-4 tracking-wider uppercase font-mono ${theme.textMuted}`}>
               Specially prepared for {asset.contact_person}
             </div>
          )}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-medium leading-tight tracking-tight mb-6">
            A Creative Concept<br />For {asset.brand_name}.
          </h1>
          {asset.outreach_message && (
            <p className={`text-lg sm:text-xl leading-relaxed ${theme.textMuted}`}>
              {asset.outreach_message}
            </p>
          )}
        </motion.section>

        {/* DESIGN PREVIEW */}
        <motion.section variants={itemVariants} className="mb-20">
           <div className={`p-4 sm:p-8 rounded-3xl ${theme.card} ${theme.border} border shadow-xl shadow-stone-900/5 backdrop-blur-xl relative group overflow-hidden`}>
             <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-stone-100/50">
               {asset.asset_url.toLowerCase().match(/\.(mp4|webm)$/) ? (
                 <video src={asset.asset_url} autoPlay loop muted playsInline className="object-cover w-full h-full" />
               ) : (
                 <Image src={asset.asset_url} alt={`Design for ${asset.brand_name}`} fill className="object-cover hover:scale-[1.02] transition-transform duration-700 ease-out" unoptimized />
               )}
             </div>
           </div>
        </motion.section>

        {/* WHY WE CREATED THIS */}
        {(asset.why_we_created_this || asset.design_purpose) && (
          <motion.section variants={itemVariants} className="mb-20 max-w-2xl mx-auto text-center">
            <h2 className="text-xl sm:text-2xl font-display font-medium mb-6">The Process & Intent</h2>
            <div className={`space-y-6 text-base sm:text-lg leading-relaxed ${theme.textMuted}`}>
              {asset.why_we_created_this && <p>{asset.why_we_created_this}</p>}
              {asset.design_purpose && <p>{asset.design_purpose}</p>}
            </div>
          </motion.section>
        )}

        {/* DOWNLOAD AREA */}
        <motion.section variants={itemVariants} className="mb-24 flex justify-center">
           <button 
             onClick={handleDownload}
             className={`group relative inline-flex items-center justify-center gap-3 px-8 py-4 text-base rounded-full transition-all duration-300 hover:scale-105 active:scale-95 ${theme.accent} shadow-lg`}
           >
             <span>Download High-Res Asset</span>
             <Download className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
           </button>
        </motion.section>

        {/* ABOUT THE AGENCY */}
        <motion.section variants={itemVariants} className={`pt-12 border-t ${theme.border} text-center`}>
           <h3 className="font-display font-medium text-lg mb-2">{asset.agency_name}</h3>
           {asset.sub_brand && <p className={`text-sm mb-6 ${theme.textMuted}`}>{asset.sub_brand}</p>}
           
           <div className="flex justify-center gap-6">
             {asset.website_link && (
               <a href={asset.website_link} target="_blank" rel="noreferrer" className={`hover:opacity-60 transition-opacity ${theme.text}`}>
                 <Globe className="w-5 h-5" />
               </a>
             )}
             {asset.instagram_link && (
               <a href={asset.instagram_link} target="_blank" rel="noreferrer" className={`hover:opacity-60 transition-opacity ${theme.text}`}>
                 <Instagram className="w-5 h-5" />
               </a>
             )}
             {asset.whatsapp_link && (
               <a href={asset.whatsapp_link} target="_blank" rel="noreferrer" className={`hover:opacity-60 transition-opacity ${theme.text}`}>
                 <MessageCircle className="w-5 h-5" />
               </a>
             )}
           </div>
        </motion.section>
      </motion.main>
    </div>
  );
}
