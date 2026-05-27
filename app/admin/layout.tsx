import Link from 'next/link';

export default function AdminLayout({children}: {children: React.ReactNode}) {
  return (
    <div className="min-h-screen bg-[#FDFCFB] flex flex-col font-sans">
      <header className="border-b border-stone-200 bg-white/50 backdrop-blur top-0 sticky z-10 px-6 py-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-6 text-sm">
           <h1 className="font-display font-semibold text-lg tracking-tight text-stone-900 mr-4">Ezey Arc Admin</h1>
           <Link href="/admin" className="text-stone-500 hover:text-stone-900 transition-colors font-medium">Create Links</Link>
           <Link href="/admin/analytics" className="text-stone-500 hover:text-stone-900 transition-colors font-medium">Analytics</Link>
        </div>
        <div className="text-xs font-mono text-stone-500 bg-stone-100 px-3 py-1 rounded-full">Secure Dashboard</div>
      </header>
      <main className="flex-1 p-6 sm:p-10 max-w-7xl mx-auto w-full">
        {children}
      </main>
    </div>
  )
}
