'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Loader2, Send, CheckCircle2 } from 'lucide-react';
import SubPageShell from '@/components/SubPageShell';

const OFFICIAL_EMAILS = [
  { label: 'Sales & New Projects', email: 'sales@avatek.ai' },
  { label: 'Global Desk', email: 'global@avatek.ai' },
  { label: 'Enterprise Architecture', email: 'enterprise@avatek.ai' },
  { label: 'Finance & Billing', email: 'finance@avatek.ai' },
  { label: 'Legal & Compliance', email: 'legal@avatek.ai' },
  { label: '24/7 NOC & Security', email: 'noc@avatek.ai' },
];

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [objective, setObjective] = useState('24/7 Autonomous Voice Agents');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: objective.includes('$499') ? 'PILOT' : 'CUSTOM_PROPOSAL',
          name,
          email,
          phone: phone || null,
          company: company || null,
          objective,
          currency: 'USD',
          amount: objective.includes('$499') ? 499 : null,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        showToast(data.message || 'Inquiry saved! Our Global Desk will respond shortly.', 'success');
        setName('');
        setEmail('');
        setPhone('');
        setCompany('');
      } else {
        showToast(data.error || 'Could not submit inquiry. Please try again.', 'error');
      }
    } catch {
      showToast('Network error. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SubPageShell active="contact">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className={`fixed top-5 right-5 z-[60] max-w-sm rounded-2xl border px-4 py-3 shadow-2xl backdrop-blur-xl flex items-center gap-3 text-xs font-medium ${
              toast.type === 'success'
                ? 'bg-emerald-950/90 border-emerald-500/40 text-emerald-200'
                : 'bg-red-950/90 border-red-500/40 text-red-200'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-12">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl space-y-4"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-[11px] font-mono uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5" /> Direct Enterprise Contact
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Connect With Our <span className="gold-gradient-text">Global Desks</span>.
          </h1>
          <p className="text-slate-300 text-base leading-relaxed">
            Every inquiry routes directly to our enterprise CRM and is handled under strict NDA by
            our New Town Ecospace Hub engineering leadership.
          </p>
        </motion.section>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Inquiry Form */}
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 sm:p-8 space-y-4"
          >
            <h2 className="text-xl font-bold text-white mb-2">Send an Enterprise Inquiry</h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Full Name &amp; Title *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Jordan Blake, CTO"
                  className="w-full rounded-xl bg-[#0B0D13] border border-white/10 px-3.5 py-2.5 text-sm focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Corporate Email *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-xl bg-[#0B0D13] border border-white/10 px-3.5 py-2.5 text-sm focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Phone (Optional)</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 / +1 / +44 ..."
                  className="w-full rounded-xl bg-[#0B0D13] border border-white/10 px-3.5 py-2.5 text-sm focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Company (Optional)</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Organization name"
                  className="w-full rounded-xl bg-[#0B0D13] border border-white/10 px-3.5 py-2.5 text-sm focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1.5">Primary Objective</label>
              <select
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
                className="w-full rounded-xl bg-[#0B0D13] border border-white/10 px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
              >
                <option value="24/7 Autonomous Voice Agents" className="bg-[#0B0D13]">
                  24/7 Autonomous Voice Agents
                </option>
                <option value="Sovereign Private LLM / Air-Gapped RAG" className="bg-[#0B0D13]">
                  Sovereign Private LLM / Air-Gapped RAG
                </option>
                <option value="AVA Enterprise SaaS / Dedicated AI Pod ($3,500+/mo)" className="bg-[#0B0D13]">
                  AVA Enterprise SaaS / Dedicated AI Pod ($3,500+/mo)
                </option>
                <option value="$499 7-Day Live Enterprise Pilot" className="bg-[#0B0D13]">
                  $499 7-Day Live Enterprise Pilot
                </option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full gold-btn py-3 rounded-xl text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              {loading ? 'Submitting Inquiry...' : 'Submit Enterprise Inquiry'}
            </button>
          </motion.form>

          {/* HQ & Official Emails */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 space-y-3">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-mono uppercase">
                <MapPin className="w-4 h-4" /> India Headquarters
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">
                Unit 5B-0710, 7th Floor, Block 5B (Central Tower), Ecospace Business Towers, Action Area II, New Town, Kolkata – 700160, India
              </p>
              <a
                href="tel:+913340008900"
                className="inline-flex items-center gap-2 text-sm font-mono text-emerald-400 hover:underline pt-1"
              >
                <Phone className="w-4 h-4" /> +91 33 4000 8900
              </a>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 space-y-3">
              <div className="text-xs font-mono text-sky-400 uppercase">
                Official Department Channels
              </div>
              <div className="grid gap-2.5 text-xs">
                {OFFICIAL_EMAILS.map((item) => (
                  <div
                    key={item.email}
                    className="flex items-center justify-between gap-2 py-1.5 border-b border-white/5 last:border-0"
                  >
                    <span className="text-slate-400">{item.label}</span>
                    <a
                      href={`mailto:${item.email}`}
                      className="font-mono text-amber-300 hover:underline"
                    >
                      {item.email}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </SubPageShell>
  );
}
