import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FDFCFB] flex flex-col items-center justify-center font-sans p-6 text-stone-900 selection:bg-stone-200/50">
      <div className="max-w-2xl text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 text-stone-600 border border-stone-200 text-sm font-mono tracking-tight">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          System Online
        </div>
        
        <h1 className="text-4xl sm:text-6xl font-display font-medium tracking-tight">
          Ezey Arc
        </h1>
        
        <p className="text-lg text-stone-500 max-w-lg mx-auto">
          A premium asset presentation platform. Craft personalized, high-trust delivery experiences for your creative clients.
        </p>

        <div className="pt-8 flex flex-col items-center gap-4">
          <Link 
            href="/admin" 
            className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium rounded-full bg-[#1C1917] text-[#FAFAFA] transition-all hover:bg-[#292524] active:scale-95"
          >
            Access Dashboard
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <span className="text-xs text-stone-400 font-mono">Restricted Access</span>
        </div>
      </div>
    </div>
  );
}
