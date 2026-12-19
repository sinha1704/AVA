import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function SubPageShell({
  active,
  children,
}: {
  active: 'about' | 'team' | 'contact';
  children: React.ReactNode;
}) {
  const navLinks = [
    { key: 'home', label: 'Home', href: '/' },
    { key: 'about', label: 'About Us', href: '/about' },
    { key: 'team', label: 'Core Team', href: '/team' },
    { key: 'contact', label: 'Contact', href: '/contact' },
  ];

  return (
    <div className="min-h-screen bg-[#050507] text-slate-100 relative overflow-x-clip flex flex-col">
      {/* Ambient Radial Glows */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-amber-500/10 blur-[130px]" />
        <div className="absolute top-1/3 -right-40 w-[480px] h-[480px] rounded-full bg-sky-500/10 blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 w-[420px] h-[420px] rounded-full bg-emerald-500/5 blur-[120px]" />
      </div>

      {/* Subtle Engineering Grid */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Sticky Glassmorphic Header */}
      <header className="sticky top-3 z-40 px-4 mt-3">
        <div className="max-w-7xl mx-auto rounded-2xl border border-white/10 bg-black/65 backdrop-blur-xl px-5 h-16 flex items-center justify-between shadow-2xl shadow-black/50">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/ava-logo.jpg"
              alt="AVA by Avatek Global Technologies"
              className="w-10 h-10 rounded-xl object-cover border border-amber-500/40 shrink-0"
            />
            <div>
              <div className="font-bold tracking-widest text-sm leading-none text-amber-300">
                AVA
              </div>
              <div className="text-[10px] text-slate-300 tracking-wider uppercase mt-0.5">
                AVATEK GLOBAL TECHNOLOGIES
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-xs font-medium">
            {navLinks.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={
                  active === item.key
                    ? 'text-amber-300 font-semibold'
                    : 'text-slate-300 hover:text-amber-300 transition'
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/10 bg-white/5 hover:border-amber-400/50 text-xs font-medium transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Portal
          </Link>
        </div>
      </header>

      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 py-14 sm:py-16">
        {children}
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[#040406] py-8 px-4 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>© 2026–2027 Avatek Global Technologies Private Limited. All Rights Reserved.</span>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/about" className="hover:text-amber-300 transition">About</Link>
            <Link href="/team" className="hover:text-amber-300 transition">Core Team</Link>
            <Link href="/contact" className="hover:text-amber-300 transition">Contact</Link>
            <Link href="/privacy-policy" className="hover:text-amber-300 transition">Privacy</Link>
            <Link href="/terms-of-service" className="hover:text-amber-300 transition">Terms</Link>
            <Link href="/refund-policy" className="hover:text-amber-300 transition">Refunds</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
