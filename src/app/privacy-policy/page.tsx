import Link from 'next/link';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#050507] text-slate-200 px-4 py-16">
      <div className="max-w-3xl mx-auto space-y-6">
        <Link href="/" className="text-xs text-amber-400 hover:underline">
          ← Back to Avatek Enterprise Portal
        </Link>
        <h1 className="text-3xl font-bold text-white">Privacy Policy</h1>
        <p className="text-xs text-slate-400">
          Avatek Global Technologies Private Limited • 11th Floor, Unit 5B-1116, Ecospace Business Towers, New Town, Kolkata – 700160, India
        </p>
        <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
          <p>
            Avatek Global Technologies Private Limited (&ldquo;AVA&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;) respects your privacy and processes enterprise inquiry data in compliance with EU/UK GDPR, US HIPAA, and India DPDP Act requirements.
          </p>
          <p>
            Information submitted via our executive demo, pilot checkout, or voice sandbox forms is used strictly to provision requested evaluations, schedule briefings, and fulfill contractual engagements. We never sell or rent client data to third parties.
          </p>
          <p>
            For data access, deletion, or compliance inquiries, contact{' '}
            <a href="mailto:legal@avatek.ai" className="text-amber-400 underline">
              legal@avatek.ai
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
}
