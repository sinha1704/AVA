import Link from 'next/link';

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-[#050507] text-slate-200 px-4 py-16">
      <div className="max-w-3xl mx-auto space-y-6">
        <Link href="/" className="text-xs text-amber-400 hover:underline">
          ← Back to Avatek Enterprise Portal
        </Link>
        <h1 className="text-3xl font-bold text-white">Refund Policy</h1>
        <p className="text-xs text-slate-400">
          Avatek Global Technologies Private Limited • 11th Floor, Unit 5B-1116, Ecospace Business Towers, New Town, Kolkata – 700160, India
        </p>
        <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
          <p>
            The $499 7-Day Live Enterprise Pilot fee is 100% credited toward your first monthly Enterprise AI Retainer Pod ($3,500+/mo) upon conversion.
          </p>
          <p>
            If sandbox provisioning has not commenced, pilot fees may be refunded within 7 calendar days of payment. Retainer and custom engineering milestones are governed by the applicable Statement of Work (SOW).
          </p>
          <p>
            For billing or refund requests, contact{' '}
            <a href="mailto:finance@avatek.ai" className="text-amber-400 underline">
              finance@avatek.ai
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
}
