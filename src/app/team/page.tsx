'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Users, ArrowRight } from 'lucide-react';
import SubPageShell from '@/components/SubPageShell';
import TeamCard3D, { type TeamMember } from '@/components/TeamCard3D';

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'shatadal',
    name: 'Shatadal',
    role: 'CMD • Principal AI & Strategy Lead',
    division: 'Executive Leadership',
    initials: 'SS',
    email: 'global@avatek.ai',
    accent: 'gold',
    bio: 'Leads enterprise AI transformation roadmaps, sovereign architecture strategy, and global client delivery across North America, Europe, and the GCC.',
    skills: ['AI Strategy', 'Fractional CAIO', 'Enterprise Architecture'],
  },
  {
    id: 'ashiqur',
    name: 'Ashiqur Rahaman',
    role: 'Cybersecurity, VAPT & NOC Lead',
    division: 'Cyber Defense & NOC',
    initials: 'AR',
    email: 'noc@avatek.ai',
    accent: 'emerald',
    bio: 'Directs OWASP LLM Top-10 security hardening, penetration testing audits, and 24/7 managed NOC SLA monitoring from our Kolkata hub.',
    skills: ['VAPT Audits', 'Zero-Trust', '24/7 NOC'],
  },
  {
    id: 'voice-pod',
    name: 'Neural Voice Pod',
    role: 'Voice AI & Telephony Engineering',
    division: 'Agentic Voice Edge',
    initials: 'NV',
    email: 'enterprise@avatek.ai',
    accent: 'cyan',
    bio: 'Specializes in sub-320ms autonomous voice receptionists, outbound SDR engines, SIP trunking, and compliant TCPA/GDPR/TRAI call orchestration.',
    skills: ['Deepgram Nova-2', 'ElevenLabs', 'Vapi / Twilio'],
  },
  {
    id: 'llm-pod',
    name: 'Sovereign LLM Pod',
    role: 'Private Models & Air-Gapped RAG',
    division: 'Applied AI R&D',
    initials: 'SL',
    email: 'enterprise@avatek.ai',
    accent: 'purple',
    bio: 'Deploys VPC-isolated open-weight LLMs, hybrid Qdrant/pgvector RAG pipelines, PII redaction guardrails, and document OCR intelligence.',
    skills: ['Llama 3.3', 'LangGraph + MCP', 'Qdrant RAG'],
  },
  {
    id: 'saas-pod',
    name: 'AVA Cloud & SaaS Pod',
    role: 'Full-Stack Multi-Tenant Engineering',
    division: 'SaaS & DevSecOps',
    initials: 'SC',
    email: 'sales@avatek.ai',
    accent: 'cyan',
    bio: 'Architects high-throughput Next.js portals, PostgreSQL RLS SaaS backends, AI-native mobile apps, and FinOps-optimized cloud infrastructure.',
    skills: ['Next.js', 'PostgreSQL', 'Terraform IaC'],
  },
  {
    id: 'legal-finance',
    name: 'Global Compliance & Treasury',
    role: 'Export Governance, Legal & Billing',
    division: 'Corporate Operations',
    initials: 'GC',
    email: 'finance@avatek.ai',
    accent: 'gold',
    bio: 'Manages e-Stamped NDAs, IP transfer agreements, GDPR/HIPAA/DPDP compliance, 0% GST Export LUT invoicing, and Skydo ACH/SEPA settlements.',
    skills: ['GDPR / DPDP', '0% GST LUT', 'e-FIRA / W-8BEN-E'],
  },
];

export default function TeamPage() {
  return (
    <SubPageShell active="team">
      <div className="space-y-12">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl space-y-4"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-300 text-[11px] font-mono uppercase tracking-wider">
            <Users className="w-3.5 h-3.5" /> Core Leadership &amp; Engineering Pods
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            The Minds Behind <span className="gold-gradient-text">AVA Intelligence</span>.
          </h1>
          <p className="text-slate-300 text-base leading-relaxed">
            Senior architects, security specialists, and full-stack AI pods operating 24/7 from
            New Town Ecospace Hub, Kolkata — hover any card to inspect the 3D holographic profile.
          </p>
        </motion.section>

        <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM_MEMBERS.map((member, idx) => (
            <TeamCard3D key={member.id} member={member} index={idx} />
          ))}
        </section>

        <section className="rounded-3xl border border-amber-500/20 bg-gradient-to-r from-amber-500/10 via-white/[0.02] to-sky-500/10 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-white">Need a Dedicated AI Engineering Pod?</h2>
            <p className="text-sm text-slate-300 mt-1">
              Launch a senior pod within 5 business days — backed by NDA and 100% IP transfer.
            </p>
          </div>
          <Link
            href="/contact"
            className="gold-btn px-6 py-3 rounded-xl text-sm inline-flex items-center gap-2 shrink-0"
          >
            Engage Our Team <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </SubPageShell>
  );
}
