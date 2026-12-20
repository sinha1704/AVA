import Link from 'next/link';
import { CheckCircle2, ArrowLeft } from 'lucide-react';

export default async function UnsubscribePage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email } = await searchParams;

  return (
    <div className="min-h-screen bg-[#050507] text-slate-200 relative overflow-hidden flex items-center justify-center px-4 py-14">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-40 -left-40 w-[460px] h-[460px] rounded-full bg-amber-500/10 blur-[130px]" />
        <div className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-emerald-500/10 blur-[130px]" />
      </div>

      <div className="relative z-10 max-w-md w-full rounded-3xl border border-white/10 bg-[#0B0D13]/90 backdrop-blur-xl p-8 text-center space-y-5 shadow-2xl">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold text-white">You&apos;re Unsubscribed</h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          {email ? (
            <>
              <span className="font-mono text-amber-300">{email}</span> has been marked for
              permanent opt-out. You will not receive further outreach from Avatek Global
              Technologies.
            </>
          ) : (
            <>
              Your email address has been marked for permanent opt-out. You will not receive
              further outreach from Avatek Global Technologies.
            </>
          )}
        </p>
        <p className="text-xs text-slate-500">
          Need assistance? Contact{' '}
          <a href="mailto:legal@avatek.ai" className="text-amber-400 underline">
            legal@avatek.ai
          </a>
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/10 bg-white/5 hover:border-amber-400/50 text-xs font-medium transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Return to AVA
        </Link>
      </div>
    </div>
  );
}
