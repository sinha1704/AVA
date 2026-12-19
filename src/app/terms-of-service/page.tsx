import Link from 'next/link';

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-[#050507] text-slate-200 px-4 py-16">
      <div className="max-w-3xl mx-auto space-y-6">
        <Link href="/" className="text-xs text-amber-400 hover:underline">
          ← Back to Avatek Enterprise Portal
        </Link>
        <h1 className="text-3xl font-bold text-white">Terms of Service</h1>
        <p className="text-xs text-slate-400">
          Avatek Global Technologies Private Limited • 11th Floor, Unit 5B-1116, Ecospace Business Towers, New Town, Kolkata – 700160, India
        </p>
        <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
          <p>
            By accessing the AVA Enterprise Portal or engaging Avatek Global Technologies Private Limited for pilot or retainer services, you agree to these Terms of Service and any executed Master Services Agreement (MSA) or NDA.
          </p>
          <p>
            All custom intellectual property developed under cleared enterprise retainers transfers 100% to the client upon full settlement, while core AVA platform frameworks remain the property of Avatek Global Technologies Private Limited.
          </p>
          <p>
            For legal notices or contract inquiries, contact{' '}
            <a href="mailto:legal@avatek.ai" className="text-amber-400 underline">
              legal@avatek.ai
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
}
