'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Building2, Globe2, ShieldCheck, Cpu, ArrowRight, Sparkles } from 'lucide-react';
import SubPageShell from '@/components/SubPageShell';

const PILLARS = [
  {
    title: 'Agentic AI & Neural Voice',
    desc: 'Sub-320ms interruption-aware voice receptionists, outbound SDR engines, and WhatsApp Business API concierges built for global enterprises.',
    icon: Sparkles,
    color: 'text-sky-400',
  },
  {
    title: 'Sovereign Private LLMs',
    desc: 'Air-gapped open-weight model deployments and citation-backed RAG knowledge bases isolated inside your private cloud VPC.',
    icon: ShieldCheck,
    color: 'text-emerald-400',
  },
  {
    title: 'Enterprise SaaS & Cloud',
    desc: 'Multi-tenant B2B platforms, edge web portals, AI-native mobile apps, and FinOps-hardened AWS/GCP infrastructure.',
    icon: Cpu,
    color: 'text-amber-400',
  },
  {
    title: 'Global Engineering Pods',
    desc: 'Dedicated senior AI architects and full-stack engineers operating 24/7 from our New Town Ecospace Hub in Kolkata.',
    icon: Globe2,
    color: 'text-violet-400',
  },
];

export default function AboutPage() {
  return (
    <SubPageShell active="about">
      <div className="space-y-16">
        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl space-y-5"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-[11px] font-mono uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5" /> About Avatek Global Technologies
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Engineering Sovereign <span className="gold-gradient-text">AI Systems</span> From India
            for the World.
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl">
            Avatek Global Technologies Private Limited — operating under our sole flagship brand{' '}
            <strong className="text-white">AVA</strong> — partners with ambitious enterprises across
            North America, the UK &amp; Europe, the GCC, and India to ship production-grade voice
            agents, private LLMs, and multi-tenant cloud SaaS platforms.
          </p>
        </motion.section>

        {/* Key Metrics */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {[
            { label: 'Core AI Blueprints', value: '25+', color: 'text-amber-400' },
            { label: 'Edge Voice Latency', value: '312ms', color: 'text-sky-400' },
            { label: 'Ticket Containment', value: '84.0%', color: 'text-emerald-400' },
            { label: 'Export Governance', value: '0% GST LUT', color: 'text-white' },
          ].map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6"
            >
              <div className="text-[11px] font-mono text-slate-400 uppercase">{m.label}</div>
              <div className={`text-3xl font-extrabold tabular-nums mt-1 ${m.color}`}>
                {m.value}
              </div>
            </div>
          ))}
        </motion.section>

        {/* 4 Core Pillars */}
        <section className="space-y-6">
          <div>
            <span className="text-xs font-mono text-sky-400 uppercase tracking-widest">
              Our Engineering Pillars
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold mt-1">Built for Enterprise Scale</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {PILLARS.map((p, idx) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] hover:border-amber-500/40 p-6 space-y-3 transition"
                >
                  <Icon className={`w-6 h-6 ${p.color}`} />
                  <h3 className="text-lg font-bold text-white">{p.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{p.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* HQ & Compliance */}
        <section className="grid lg:grid-cols-12 gap-6 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 sm:p-8">
          <div className="lg:col-span-7 space-y-3">
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">
              Global Headquarters
            </span>
            <h2 className="text-2xl font-bold text-white">New Town Ecospace Hub, Kolkata</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Unit 5B-0710, 7th Floor, Block 5B (Central Tower), Ecospace Business Towers, Action Area II, New Town, Kolkata – 700160, India
            </p>
            <p className="text-sm font-mono text-amber-300">+91 33 4000 8900</p>
            <p className="text-xs text-slate-400 pt-1">
              Aligned with EU/UK GDPR, US HIPAA zero-retention BAA workflows, India DPDP Act, and
              STPI SOFTEX certified software exports.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col justify-center gap-3">
            <Link
              href="/team"
              className="gold-btn px-5 py-3 rounded-xl text-sm inline-flex items-center justify-center gap-2"
            >
              Meet Our Core Team <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="px-5 py-3 rounded-xl border border-white/10 hover:border-amber-400 text-sm font-semibold text-center transition"
            >
              Contact Executive Desk
            </Link>
          </div>
        </section>
      </div>
    </SubPageShell>
  );
}
