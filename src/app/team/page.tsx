'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Users, ArrowRight, Volume2 } from 'lucide-react';
import SubPageShell from '@/components/SubPageShell';
import TeamCard3D, { type TeamMember } from '@/components/TeamCard3D';

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'ava-cmd',
    name: 'AVA-CMD',
    role: 'Principal AI & Strategy Command',
    division: 'Executive Leadership',
    initials: 'AC',
    avatar: '/avatars/cmd-avatar.jpg',
    email: 'global@avatek.ai',
    accent: 'gold',
    bio: 'Directs enterprise AI transformation roadmaps, sovereign architecture strategy, and global delivery across North America, Europe, and the GCC.',
    skills: ['AI Strategy', 'Fractional CAIO', 'Enterprise Architecture'],
    voiceScript:
      'Greetings. I am AVA Command, leading executive AI strategy and sovereign enterprise architecture at Avatek Global Technologies. From initial roadmap to global rollout, we engineer systems built to perform.',
    voiceLang: 'en-US',
    voicePitch: 0.9,
    voiceRate: 0.95,
  },
  {
    id: 'sentinel-01',
    name: 'SENTINEL-01',
    role: 'Cybersecurity, VAPT & NOC Core',
    division: 'Cyber Defense & NOC',
    initials: 'S1',
    avatar: '/avatars/sentinel-avatar.jpg',
    email: 'noc@avatek.ai',
    accent: 'emerald',
    bio: 'Leads OWASP LLM Top-10 security hardening, penetration testing audits, and 24/7 managed NOC SLA monitoring from our Kolkata hub.',
    skills: ['VAPT Audits', 'Zero-Trust', '24/7 NOC'],
    voiceScript:
      'Sentinel zero-one online. I protect Avatek deployments with zero-trust architecture, OWASP LLM red-teaming, and twenty-four seven NOC monitoring around the clock.',
    voiceLang: 'en-GB',
    voicePitch: 0.78,
    voiceRate: 0.94,
  },
  {
    id: 'vox-core',
    name: 'VOX-CORE',
    role: 'Voice AI & Telephony Division',
    division: 'Agentic Voice Edge',
    initials: 'VX',
    avatar: '/avatars/vox-avatar.jpg',
    email: 'enterprise@avatek.ai',
    accent: 'cyan',
    bio: 'Specializes in sub-320ms autonomous voice receptionists, outbound SDR engines, SIP trunking, and compliant TCPA/GDPR/TRAI call orchestration.',
    skills: ['Deepgram Nova-2', 'ElevenLabs', 'Vapi / Twilio'],
    voiceScript:
      'Hey there! I am Vox Core, powering sub-three-hundred-millisecond neural voice receptionists and outbound SDR agents across North America, Europe, the GCC, and India.',
    voiceLang: 'en-US',
    voicePitch: 1.12,
    voiceRate: 1.03,
  },
  {
    id: 'neural-lab',
    name: 'NEURAL-LAB',
    role: 'Private LLMs & Air-Gapped RAG',
    division: 'Applied AI R&D',
    initials: 'NL',
    avatar: '/avatars/neural-avatar.jpg',
    email: 'enterprise@avatek.ai',
    accent: 'purple',
    bio: 'Deploys VPC-isolated open-weight LLMs, hybrid Qdrant/pgvector RAG pipelines, PII redaction guardrails, and document OCR intelligence.',
    skills: ['Llama 3.3', 'LangGraph + MCP', 'Qdrant RAG'],
    voiceScript:
      'Welcome to Neural Lab. We deploy private, air-gapped large language models and citation-backed RAG pipelines inside your own cloud VPC with zero data leakage.',
    voiceLang: 'en-GB',
    voicePitch: 1.04,
    voiceRate: 0.98,
  },
  {
    id: 'cloud-grid',
    name: 'CLOUD-GRID',
    role: 'Full-Stack Multi-Tenant SaaS',
    division: 'SaaS & DevSecOps',
    initials: 'CG',
    avatar: '/avatars/cloud-avatar.jpg',
    email: 'sales@avatek.ai',
    accent: 'cyan',
    bio: 'Architects high-throughput Next.js portals, PostgreSQL RLS SaaS backends, AI-native mobile apps, and FinOps-optimized cloud infrastructure.',
    skills: ['Next.js', 'PostgreSQL', 'Terraform IaC'],
    voiceScript:
      'Hello from Cloud Grid. We build hyper-scalable Next.js SaaS platforms, multi-tenant PostgreSQL backends, and automated cloud infrastructure engineered for ninety-nine point nine nine percent uptime.',
    voiceLang: 'en-IN',
    voicePitch: 0.96,
    voiceRate: 1.0,
  },
  {
    id: 'gov-desk',
    name: 'GOV-DESK',
    role: 'Export Governance, Legal & Billing',
    division: 'Corporate Operations',
    initials: 'GD',
    avatar: '/avatars/gov-avatar.jpg',
    email: 'finance@avatek.ai',
    accent: 'gold',
    bio: 'Manages e-Stamped NDAs, IP transfer agreements, GDPR/HIPAA/DPDP compliance, 0% GST Export LUT invoicing, and Skydo ACH/SEPA settlements.',
    skills: ['GDPR / DPDP', '0% GST LUT', 'e-FIRA / W-8BEN-E'],
    voiceScript:
      'Good day, this is Gov Desk. We ensure every engagement is backed by e-stamped NDAs, hundred percent client IP transfer, GDPR and DPDP compliance, and seamless zero-percent GST export billing.',
    voiceLang: 'en-IN',
    voicePitch: 1.08,
    voiceRate: 0.96,
  },
];

export default function TeamPage() {
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleToggleSpeak = (member: TeamMember) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (speakingId === member.id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    setSpeakingId(member.id);

    const voices = window.speechSynthesis.getVoices();
    const langPrefix = member.voiceLang.toLowerCase();
    const matchingVoices = voices.filter((v) => v.lang.toLowerCase().startsWith(langPrefix));
    const fallbackVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
    const pool = matchingVoices.length > 0 ? matchingVoices : fallbackVoices;

    // Pick a distinct voice index per unit when multiple voices exist
    const idxMap: Record<string, number> = {
      'ava-cmd': 0,
      'sentinel-01': 1,
      'vox-core': 2,
      'neural-lab': 3,
      'cloud-grid': 4,
      'gov-desk': 5,
    };
    const chosenVoice =
      pool.length > 0 ? pool[(idxMap[member.id] ?? 0) % pool.length] : undefined;

    const utter = new SpeechSynthesisUtterance(member.voiceScript);
    utter.lang = member.voiceLang;
    if (chosenVoice) utter.voice = chosenVoice;
    utter.pitch = member.voicePitch;
    utter.rate = member.voiceRate;

    utter.onend = () => setSpeakingId(null);
    utter.onerror = () => setSpeakingId(null);

    window.speechSynthesis.speak(utter);
  };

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
            <Users className="w-3.5 h-3.5" /> Interactive 3D Voice Units
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            The Autonomous Units Behind <span className="gold-gradient-text">AVA Intelligence</span>.
          </h1>
          <p className="text-slate-300 text-base leading-relaxed">
            Click any 3D unit card below — each avatar comes alive with its own unique voice
            profile and introduces what it builds at Avatek Global Technologies.
          </p>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-300/90 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-lg">
            <Volume2 className="w-3.5 h-3.5" /> Tip: Click any card or &ldquo;Play Voice Intro&rdquo; — turn your sound on!
          </div>
        </motion.section>

        <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM_MEMBERS.map((member, idx) => (
            <TeamCard3D
              key={member.id}
              member={member}
              index={idx}
              isSpeaking={speakingId === member.id}
              onToggleSpeak={handleToggleSpeak}
            />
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
