'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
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
    voiceClauses: [
      { text: 'Good to meet you. I am AVA Command.', pauseMs: 320 },
      { text: 'I lead executive AI strategy and sovereign architecture here at Avatek Global Technologies.', pauseMs: 340 },
      { text: 'From first blueprint to global launch, we build systems designed to scale.', pauseMs: 0 },
    ],
    voiceLang: 'en-US',
    voicePitch: 0.92,
    voiceRate: 0.94,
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
    voiceClauses: [
      { text: 'Sentinel zero-one, reporting in.', pauseMs: 300 },
      { text: 'I protect every Avatek deployment with zero-trust security and OWASP LLM red-teaming.', pauseMs: 320 },
      { text: 'And our NOC monitors production systems twenty-four seven, without fail.', pauseMs: 0 },
    ],
    voiceLang: 'en-GB',
    voicePitch: 0.82,
    voiceRate: 0.92,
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
    voiceClauses: [
      { text: 'Hey! I am Vox Core.', pauseMs: 260 },
      { text: 'We engineer ultra-fast, natural voice receptionists and outbound SDR agents.', pauseMs: 300 },
      { text: 'They book meetings, qualify leads, and stay compliant across the US, Europe, the GCC, and India.', pauseMs: 0 },
    ],
    voiceLang: 'en-US',
    voicePitch: 1.08,
    voiceRate: 1.0,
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
    voiceClauses: [
      { text: 'Welcome to Neural Lab.', pauseMs: 280 },
      { text: 'We deploy private, air-gapped large language models directly inside your own cloud VPC.', pauseMs: 330 },
      { text: 'Zero data leakage, full citations, and complete audit control.', pauseMs: 0 },
    ],
    voiceLang: 'en-GB',
    voicePitch: 1.02,
    voiceRate: 0.96,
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
    voiceClauses: [
      { text: 'Hello from Cloud Grid.', pauseMs: 270 },
      { text: 'We build fast Next.js SaaS platforms, multi-tenant Postgres backends, and automated cloud stacks.', pauseMs: 320 },
      { text: 'Engineered cleanly for ninety-nine point nine nine percent uptime.', pauseMs: 0 },
    ],
    voiceLang: 'en-IN',
    voicePitch: 0.96,
    voiceRate: 0.98,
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
    voiceClauses: [
      { text: 'Hi, this is Gov Desk.', pauseMs: 280 },
      { text: 'Every client engagement comes backed by e-stamped NDAs and full IP ownership transfer.', pauseMs: 320 },
      { text: 'Plus smooth GDPR, DPDP, and zero-percent GST export billing.', pauseMs: 0 },
    ],
    voiceLang: 'en-IN',
    voicePitch: 1.06,
    voiceRate: 0.95,
  },
];

function pickNaturalVoice(lang: string, unitId: string): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return undefined;

  const qualityScore = (v: SpeechSynthesisVoice) => {
    const n = v.name.toLowerCase();
    let score = 0;
    if (n.includes('natural')) score += 60;
    if (n.includes('online')) score += 30;
    if (n.includes('google')) score += 25;
    if (
      n.includes('aria') ||
      n.includes('jenny') ||
      n.includes('guy') ||
      n.includes('ryan') ||
      n.includes('sonia') ||
      n.includes('libby') ||
      n.includes('neerja') ||
      n.includes('prabhat') ||
      n.includes('samantha') ||
      n.includes('daniel')
    ) {
      score += 20;
    }
    if (v.lang.toLowerCase().startsWith(lang.toLowerCase())) score += 40;
    else if (v.lang.toLowerCase().startsWith('en')) score += 10;
    return score;
  };

  const ranked = [...voices]
    .filter((v) => v.lang.toLowerCase().startsWith('en'))
    .sort((a, b) => qualityScore(b) - qualityScore(a));

  if (!ranked.length) return voices[0];

  const offsetMap: Record<string, number> = {
    'ava-cmd': 0,
    'sentinel-01': 1,
    'vox-core': 2,
    'neural-lab': 3,
    'cloud-grid': 4,
    'gov-desk': 5,
  };
  const topPool = ranked.slice(0, Math.min(6, ranked.length));
  return topPool[(offsetMap[unitId] ?? 0) % topPool.length];
}

export default function TeamPage() {
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [wordBeat, setWordBeat] = useState(0);
  const [audioUnlocked, setAudioUnlocked] = useState(false);
  const pauseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const beatTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const runTokenRef = useRef(0);

  const stopAllSpeech = useCallback(() => {
    runTokenRef.current += 1;
    if (pauseTimerRef.current) {
      clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
    if (beatTimerRef.current) {
      clearInterval(beatTimerRef.current);
      beatTimerRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
    setWordBeat(0);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
    const markUnlocked = () => setAudioUnlocked(true);
    window.addEventListener('pointerdown', markUnlocked, { once: true });
    return () => {
      window.removeEventListener('pointerdown', markUnlocked);
      stopAllSpeech();
    };
  }, [stopAllSpeech]);

  const startSpeaking = useCallback(
    (member: TeamMember) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

      stopAllSpeech();
      const token = runTokenRef.current;
      setSpeakingId(member.id);

      // Guaranteed syllable-cadence driver so animation never freezes even when
      // a browser voice does not emit speechSynthesis.onboundary events
      beatTimerRef.current = setInterval(() => {
        if (runTokenRef.current === token) {
          setWordBeat((b) => b + 1);
        }
      }, 170);

      const chosenVoice = pickNaturalVoice(member.voiceLang, member.id);
      let clauseIdx = 0;

      const speakClause = () => {
        if (runTokenRef.current !== token) return;
        const clause = member.voiceClauses[clauseIdx];
        if (!clause) {
          stopAllSpeech();
          return;
        }

        const utter = new SpeechSynthesisUtterance(clause.text);
        utter.lang = member.voiceLang;
        if (chosenVoice) utter.voice = chosenVoice;

        utter.pitch = member.voicePitch + (clauseIdx === 1 ? 0.02 : clauseIdx === 2 ? -0.02 : 0);
        utter.rate = member.voiceRate + (clauseIdx === 0 ? -0.03 : 0);

        utter.onboundary = () => {
          if (runTokenRef.current === token) {
            setWordBeat((b) => b + 1);
          }
        };

        utter.onend = () => {
          if (runTokenRef.current !== token) return;
          clauseIdx += 1;
          if (clauseIdx < member.voiceClauses.length) {
            pauseTimerRef.current = setTimeout(speakClause, clause.pauseMs);
          } else {
            stopAllSpeech();
          }
        };

        utter.onerror = () => {
          if (runTokenRef.current === token) {
            stopAllSpeech();
          }
        };

        window.speechSynthesis.speak(utter);
      };

      speakClause();
    },
    [stopAllSpeech]
  );

  const handleUnlockAudio = () => {
    setAudioUnlocked(true);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
      const silent = new SpeechSynthesisUtterance('');
      silent.volume = 0;
      window.speechSynthesis.speak(silent);
    }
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
            Hover or tap any 3D unit card — each avatar responds with natural clause-paced voice
            delivery, word-synced 3D motion, and its own distinct personality.
          </p>
          <button
            type="button"
            onClick={handleUnlockAudio}
            className={`inline-flex items-center gap-2 text-xs font-mono px-3.5 py-2 rounded-xl border transition ${
              audioUnlocked
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                : 'border-amber-500/40 bg-amber-500/15 text-amber-300 hover:bg-amber-500/25'
            }`}
          >
            <Volume2 className="w-3.5 h-3.5" />
            {audioUnlocked
              ? 'Hover Voice Active — hover any card or tap play'
              : 'Click once to Enable Hover Voice (required by browsers)'}
          </button>
        </motion.section>

        <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM_MEMBERS.map((member, idx) => (
            <TeamCard3D
              key={member.id}
              member={member}
              index={idx}
              isSpeaking={speakingId === member.id}
              wordBeat={speakingId === member.id ? wordBeat : 0}
              onStartSpeak={startSpeaking}
              onStopSpeak={stopAllSpeech}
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
