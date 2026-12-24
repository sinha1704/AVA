import Link from 'next/link';
import { FileText, ArrowLeft } from 'lucide-react';

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-[#050507] text-slate-200 relative overflow-hidden px-4 py-14">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-40 -left-40 w-[460px] h-[460px] rounded-full bg-amber-500/10 blur-[130px]" />
        <div className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-sky-500/10 blur-[130px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/ava-logo.jpg"
              alt="AVA"
              className="w-10 h-10 rounded-xl object-cover border border-amber-500/40"
            />
            <div>
              <div className="font-bold tracking-widest text-sm text-amber-300">AVA</div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider">
                Avatek Global Technologies
              </div>
            </div>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/10 bg-white/5 hover:border-amber-400/50 text-xs font-medium transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Portal
          </Link>
        </div>

        <div className="space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-300 text-[11px] font-mono">
            <FileText className="w-3.5 h-3.5" /> ENTERPRISE GOVERNANCE
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Terms of Service
          </h1>
          <p className="text-xs text-slate-400">
            Effective Date: January 1, 2026 • Avatek Global Technologies Private Limited, Unit 5B-0710, 7th Floor, Block 5B (Central Tower), Ecospace Business Towers, Action Area II, New Town, Kolkata – 700160, India
          </p>
        </div>

        <div className="grid gap-5">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 space-y-2">
            <h2 className="text-base font-bold text-amber-300">1. Scope of Engagement</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              By accessing the AVA Enterprise Portal or engaging Avatek Global Technologies Private Limited for pilot or retainer services, you agree to these Terms of Service and any executed Master Services Agreement (MSA) or NDA.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 space-y-2">
            <h2 className="text-base font-bold text-sky-300">2. Intellectual Property Ownership</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Upon cleared billing, 100% of custom-engineered client deliverables and workflows transfer to the client. Core AVA proprietary frameworks and pre-existing accelerators remain the property of Avatek Global Technologies Private Limited.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 space-y-2">
            <h2 className="text-base font-bold text-emerald-300">3. Legal Notices</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              For contractual or legal inquiries, contact{' '}
              <a href="mailto:legal@avatek.ai" className="text-amber-400 underline">
                legal@avatek.ai
              </a>.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 pt-4 border-t border-white/10 text-xs text-slate-400">
          <Link href="/privacy-policy" className="hover:text-amber-300">Privacy Policy →</Link>
          <Link href="/refund-policy" className="hover:text-amber-300">Refund Policy →</Link>
        </div>
      </div>
    </div>
  );
}
