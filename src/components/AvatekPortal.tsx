'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import NeuralCanvas from './NeuralCanvas';
import ArchitecturePipeline from './ArchitecturePipeline';
import VoiceOrb from './VoiceOrb';
import AnimatedNumber from './AnimatedNumber';
import {
  Phone,
  Sparkles,
  Volume2,
  Search,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Menu,
  X,
  ArrowRight,
  Lock,
  Landmark,
  ShieldCheck,
  Zap,
  Globe2,
  Activity,
  Loader2,
} from 'lucide-react';

export interface SolutionItem {
  id: string;
  number: number;
  slug: string;
  title: string;
  pillar: string;
  pillarLabel: string;
  category: string;
  deploymentWindow: string;
  description: string;
  stack: string;
  compliance: string;
}

export interface SettingItem {
  key: string;
  value: string;
  label: string;
  category: string;
}

type CurrencyCode = 'USD' | 'GBP' | 'EUR' | 'AED' | 'INR';

const CURRENCY_CONFIG: Record<
  CurrencyCode,
  { symbol: string; rate: number; deskLabel: string }
> = {
  USD: { symbol: '$', rate: 1, deskLabel: 'USA / USD' },
  GBP: { symbol: '£', rate: 0.8525, deskLabel: 'UK / GBP' },
  EUR: { symbol: '€', rate: 0.8877, deskLabel: 'EU / EUR' },
  AED: { symbol: 'AED ', rate: 2.7571, deskLabel: 'UAE & GCC / AED' },
  INR: { symbol: '₹', rate: 12.971, deskLabel: 'India / INR' },
};

const HERO_SLIDES = [
  {
    id: 1,
    pill: '01 Voice AI',
    badge: 'Pillar 01 • Neural Voice Edge',
    title: '24/7 Autonomous Neural Voice Receptionists & SDRs',
    desc: 'Natural, interruption-aware voice agents handling inbound triage, outbound qualification, and instant calendar booking across global time zones.',
    tags: ['312ms Edge Latency', 'TCPA & GDPR Ready'],
    cta: 'Test Voice Sandbox',
    href: '#sandbox',
  },
  {
    id: 2,
    pill: '02 Private LLM',
    badge: 'Pillar 02 • Sovereign Private AI',
    title: 'Air-Gapped Private LLMs & Citation-Backed RAG',
    desc: 'Deploy fine-tuned open-weight models inside your private cloud VPC with zero data leakage, PII redaction, and strict regulatory audit trails.',
    tags: ['100% VPC Isolated', 'GDPR • HIPAA • DPDP'],
    cta: 'Explore Sovereign AI',
    href: '#solutions',
  },
  {
    id: 3,
    pill: '03 AVA SaaS',
    badge: 'Pillar 03 • AVA SaaS & Cloud',
    title: 'AVA Multi-Tenant SaaS & Zero-Trust Cloud Engineering',
    desc: 'Full-cycle B2B AI SaaS platforms, sub-50ms edge web portals, AI-native mobile apps, and FinOps-optimized AWS/GCP infrastructure.',
    tags: ['PostgreSQL RLS', 'SOC2 Controls'],
    cta: 'View SaaS Blueprint',
    href: '#solutions',
  },
  {
    id: 4,
    pill: '04 Agents',
    badge: 'Cognitive Orchestration • MCP + LangGraph',
    title: 'Multi-Agent Cognitive Workflow Orchestration',
    desc: 'Connect WhatsApp Business API, CRM, ERP, and Vision OCR pipelines into self-healing agent swarms that eliminate manual back-office bottlenecks.',
    tags: ['84% Ticket Containment', 'LangGraph + n8n'],
    cta: 'View Agentic Suite',
    href: '#solutions',
  },
  {
    id: 5,
    pill: '05 Global Hub',
    badge: 'Global Delivery • 0% GST Export LUT',
    title: 'Dedicated Global AI Engineering Pods & 24/7 NOC',
    desc: 'Scale faster with senior AI Architects, white-label agency fulfillment, and fractional CAIO advisory from New Town Ecospace Hub, Kolkata.',
    tags: ['5-Day Pod Spin-Up', '24/7 Kolkata NOC'],
    cta: 'Explore Global Desks',
    href: '#global',
  },
];

const PILLAR_TABS = [
  { key: 'p1', label: '01. Agentic AI & Voice (7)' },
  { key: 'p2', label: '02. Sovereign LLMs & Data (6)' },
  { key: 'p3', label: '03. Enterprise SaaS & Cloud (6)' },
  { key: 'p4', label: '04. Global Pods & Advisory (6)' },
  { key: 'all', label: 'View All 25' },
];

export default function AvatekPortal({
  initialSolutions,
  initialSettings,
}: {
  initialSolutions: SolutionItem[];
  initialSettings: SettingItem[];
}) {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [heroTilt, setHeroTilt] = useState({ rx: 0, ry: 0 });
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  // Hero Carousel
  const [slideIdx, setSlideIdx] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  // Voice Sandbox
  const [market, setMarket] = useState<'US' | 'EU' | 'GCC' | 'IN'>('US');
  const [useCase, setUseCase] = useState<'saas' | 'realestate' | 'healthcare' | 'bfsi'>('saas');
  const [countryCode, setCountryCode] = useState('+1');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [otpSessionId, setOtpSessionId] = useState<string | null>(null);
  const [otpCode, setOtpCode] = useState('');
  const [demoOtpHint, setDemoOtpHint] = useState<string | null>(null);
  const [sandboxLog, setSandboxLog] = useState(
    '[SYSTEM READY] Select target market & use case, or test Browser Voice Preview.'
  );
  const [sandboxLoading, setSandboxLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // 25 Solutions
  const [pillarFilter, setPillarFilter] = useState<string>('p1');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSolution, setSelectedSolution] = useState<SolutionItem | null>(null);

  // ROI Simulator
  const [callsPerMonth, setCallsPerMonth] = useState(12000);
  const [teamSize, setTeamSize] = useState(8);

  // Modals
  const [activeModal, setActiveModal] = useState<'billing' | 'demo' | null>(null);

  // Lead Forms
  const [autoPilotName, setAutoPilotName] = useState('');
  const [autoPilotEmail, setAutoPilotEmail] = useState('');
  const [autoPilotStatus, setAutoPilotStatus] = useState<string | null>(null);
  const [autoPilotLoading, setAutoPilotLoading] = useState(false);

  const [demoName, setDemoName] = useState('');
  const [demoEmail, setDemoEmail] = useState('');
  const [demoObjective, setDemoObjective] = useState('24/7 Autonomous Voice Agents');
  const [demoStatus, setDemoStatus] = useState<string | null>(null);
  const [demoLoading, setDemoLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const triggerToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Live Clocks
  const [clocks, setClocks] = useState({ ist: '', est: '', gmt: '', gst: '' });

  const settingsMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const s of initialSettings) map[s.key] = s.value;
    return map;
  }, [initialSettings]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedSolution(null);
        setActiveModal(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (!autoplay) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [autoplay]);

  useEffect(() => {
    const updateClocks = () => {
      const now = new Date();
      const fmt = (tz: string) =>
        new Intl.DateTimeFormat('en-US', {
          timeZone: tz,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(now);
      setClocks({
        ist: fmt('Asia/Kolkata'),
        est: fmt('America/New_York'),
        gmt: fmt('Europe/London'),
        gst: fmt('Asia/Dubai'),
      });
    };
    updateClocks();
    const t = setInterval(updateClocks, 1000);
    return () => clearInterval(t);
  }, []);

  const filteredSolutions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return initialSolutions.filter((s) => {
      const matchesPillar = pillarFilter === 'all' || s.pillar === pillarFilter;
      const matchesSearch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.stack.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q);
      return matchesPillar && matchesSearch;
    });
  }, [initialSolutions, pillarFilter, searchQuery]);

  const annualSavingsFormatted = useMemo(() => {
    const baseUsd = teamSize * 26500 + callsPerMonth * 2.6626;
    const cfg = CURRENCY_CONFIG[currency];
    const converted = Math.round(baseUsd * cfg.rate);
    return `${cfg.symbol}${converted.toLocaleString('en-US')} / yr`;
  }, [callsPerMonth, teamSize, currency]);

  const handleBrowserVoice = () => {
    if (isSpeaking) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsSpeaking(false);
      setSandboxLog('[VOICE STOPPED] Browser voice preview stopped.');
      return;
    }

    const marketScripts: Record<'US' | 'EU' | 'GCC' | 'IN', { lang: string; label: string; lines: string[] }> = {
      US: {
        lang: 'en-US',
        label: 'USA / North America (en-US)',
        lines: [
          'Hello, this is AVA, your enterprise voice assistant from Avatek Global Technologies.',
          'I can qualify inbound leads, book executive briefings, and sync directly with HubSpot or Salesforce in real time.',
          'How may I assist your team today?',
        ],
      },
      EU: {
        lang: 'en-GB',
        label: 'UK & Europe (en-GB)',
        lines: [
          'Good day, this is AVA from Avatek Global Technologies, operating under GDPR and EU AI Act alignment.',
          'I handle executive triage, multilingual routing, and zero-retention workflow orchestration.',
          'How may I support your European desk today?',
        ],
      },
      GCC: {
        lang: 'en-GB',
        label: 'UAE & GCC (en-GB)',
        lines: [
          'Welcome, this is AVA, your executive concierge from Avatek Global Technologies.',
          'I assist enterprise teams across Dubai and Riyadh with 24/7 qualification, WhatsApp Flows, and instant scheduling.',
          'How may I assist you today?',
        ],
      },
      IN: {
        lang: 'en-IN',
        label: 'India Enterprise (en-IN)',
        lines: [
          'Hello, this is AVA from Avatek Global Technologies, New Town Ecospace Hub, Kolkata.',
          'I help enterprise teams automate voice reception, WhatsApp onboarding, and DPDP-compliant workflows.',
          'How can I assist your organization today?',
        ],
      },
    };

    const selected = marketScripts[market];
    const sentences = selected.lines;
    setSandboxLog(`[LIVE BROWSER PREVIEW • ${selected.label}] AVA: "${sentences.join(' ')}"`);
    setIsSpeaking(true);

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const voices = window.speechSynthesis.getVoices();
      const langPrefix = selected.lang.toLowerCase();
      const preferredVoice =
        voices.find(
          (v) =>
            v.lang.toLowerCase().startsWith(langPrefix) &&
            (v.name.includes('Natural') ||
              v.name.includes('Google') ||
              v.name.includes('Aria') ||
              v.name.includes('Jenny') ||
              v.name.includes('Neerja') ||
              v.name.includes('Sonia'))
        ) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix)) ||
        voices.find((v) => v.lang.startsWith('en'));

      let idx = 0;
      const speakNext = () => {
        if (idx >= sentences.length) {
          setIsSpeaking(false);
          return;
        }
        const utter = new SpeechSynthesisUtterance(sentences[idx]);
        utter.lang = selected.lang;
        if (preferredVoice) utter.voice = preferredVoice;
        utter.rate = 0.98;
        utter.pitch = 1.02;
        utter.onend = () => {
          idx += 1;
          setTimeout(speakNext, 260);
        };
        utter.onerror = () => setIsSpeaking(false);
        window.speechSynthesis.speak(utter);
      };
      speakNext();
    } else {
      setTimeout(() => setIsSpeaking(false), 4000);
    }
  };

  const handleSendOtp = async () => {
    if (!phone.trim() || phone.trim().length < 6) {
      setSandboxLog('[VALIDATION] Please enter a valid mobile number before requesting OTP.');
      return;
    }
    if (!consent) {
      setSandboxLog('[COMPLIANCE] Please accept the TCPA / GDPR / TRAI DND disclosure checkbox.');
      return;
    }
    setSandboxLoading(true);
    try {
      const res = await fetch('/api/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: phone.trim(),
          countryCode,
          market,
          useCase,
          consentAccepted: consent,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSandboxLog(`[VALIDATION] ${data.error || 'Please check your number and consent.'}`);
      } else if (data.liveTelephony === false) {
        const msg =
          data.message ||
          'Live Telephony Sandbox activates on 1 Jan 2027 — try Free Browser Voice Preview or Book Executive Demo below.';
        setSandboxLog(`[TELEPHONY SCHEDULED] ${msg}`);
        triggerToast(msg, 'success');
      } else {
        setOtpSessionId(data.sessionId);
        setDemoOtpHint(data.demoOtp || null);
        setSandboxLog(`[OTP DISPATCHED] ${data.message}`);
      }
    } catch {
      setSandboxLog('[ERROR] Network error while dispatching OTP.');
    } finally {
      setSandboxLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otpSessionId || otpCode.trim().length !== 4) {
      setSandboxLog('[VALIDATION] Enter the 4-digit OTP code.');
      return;
    }
    setSandboxLoading(true);
    try {
      const res = await fetch('/api/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: otpSessionId, otpCode: otpCode.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSandboxLog(`[OTP FAILED] ${data.error}`);
      } else {
        setSandboxLog(`[CALL INITIATED • ${data.callId}] ${data.message}`);
        setOtpSessionId(null);
        setOtpCode('');
        setDemoOtpHint(null);
      }
    } catch {
      setSandboxLog('[ERROR] Failed to verify OTP.');
    } finally {
      setSandboxLoading(false);
    }
  };

  const handleAutoPilotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAutoPilotLoading(true);
    setAutoPilotStatus(null);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'AUTOPILOT',
          name: autoPilotName,
          email: autoPilotEmail,
          currency,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        triggerToast(data.message, 'success');
        setAutoPilotName('');
        setAutoPilotEmail('');
      } else {
        triggerToast(data.error || 'Submission failed', 'error');
      }
    } finally {
      setAutoPilotLoading(false);
    }
  };

  const handleDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setDemoLoading(true);
    setDemoStatus(null);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: demoObjective.includes('$499') ? 'PILOT' : 'DEMO',
          name: demoName,
          email: demoEmail,
          objective: demoObjective,
          currency,
          amount: demoObjective.includes('$499') ? 499 : 3500,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        triggerToast(data.message, 'success');
        setDemoName('');
        setDemoEmail('');
        setActiveModal(null);
      } else {
        triggerToast(data.error || 'Submission failed', 'error');
      }
    } finally {
      setDemoLoading(false);
    }
  };

  const currentSlide = HERO_SLIDES[slideIdx];

  return (
    <div
      onMouseMove={(e) => setMousePos({ x: e.clientX, y: e.clientY })}
      className="min-h-screen bg-[#050507] text-slate-100 relative overflow-x-clip"
    >
      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-400 via-sky-400 to-emerald-400 origin-left z-[70]"
      />
      {/* Interactive Cursor Spotlight */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(212, 175, 55, 0.06), transparent 40%)`,
        }}
      />
      {/* Subtle Engineering Grid */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      {/* Ambient Background Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-amber-500/10 blur-[130px]" />
        <div className="absolute top-1/3 -right-40 w-[480px] h-[480px] rounded-full bg-sky-500/10 blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 w-[420px] h-[420px] rounded-full bg-emerald-500/5 blur-[120px]" />
      </div>

      {/* Animated Toast Notification */}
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
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                toast.type === 'success' ? 'bg-emerald-400' : 'bg-red-400'
              }`}
            />
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Glassmorphic Header */}
      <header className="sticky top-3 z-40 px-4 mt-3">
        <div className="max-w-7xl mx-auto rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl px-5 h-16 flex items-center justify-between shadow-2xl shadow-black/50">
          <a href="#" className="flex items-center gap-3">
            <img
              src="/ava-logo.jpg"
              alt="AVA by Avatek Global Technologies"
              className="w-10 h-10 rounded-xl object-cover border border-amber-500/40 shadow-md shadow-amber-500/10 shrink-0"
            />
            <div>
              <div className="font-bold tracking-widest text-sm leading-none text-amber-300">
                AVA
              </div>
              <div className="text-[10px] text-slate-300 tracking-wider uppercase mt-0.5">
                AVATEK GLOBAL TECHNOLOGIES
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-5 text-xs font-medium text-slate-300">
            <a href="#sandbox" className="hover:text-amber-300 transition">Voice Sandbox</a>
            <a href="#solutions" className="hover:text-amber-300 transition">Portfolio</a>
            <a href="#roi" className="hover:text-amber-300 transition">ROI</a>
            <Link href="/about" className="hover:text-amber-300 transition">About</Link>
            <Link href="/team" className="hover:text-amber-300 transition">Core Team</Link>
            <Link href="/contact" className="hover:text-amber-300 transition">Contact</Link>
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <select
              aria-label="Region and Currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="bg-white/5 border border-white/10 rounded-xl px-2.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-400"
            >
              <option value="USD" className="bg-[#0B0D13]">USD $</option>
              <option value="GBP" className="bg-[#0B0D13]">GBP £</option>
              <option value="EUR" className="bg-[#0B0D13]">EUR €</option>
              <option value="AED" className="bg-[#0B0D13]">AED</option>
              <option value="INR" className="bg-[#0B0D13]">INR ₹</option>
            </select>
            <button
              onClick={() => setActiveModal('billing')}
              className="px-3.5 py-2 rounded-xl text-xs font-medium border border-white/10 hover:border-amber-400/50 transition"
            >
              Wire &amp; Billing
            </button>
            <button
              onClick={() => setActiveModal('demo')}
              className="gold-btn px-4 py-2 rounded-xl text-xs shadow-lg shadow-amber-500/20"
            >
              Book Executive Demo
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 rounded-xl border border-white/10"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end"
          >
            <motion.div
              initial={{ x: 320 }}
              animate={{ x: 0 }}
              exit={{ x: 320 }}
              transition={{ type: 'spring', damping: 25 }}
              className="w-[min(20rem,88vw)] bg-[#0B0D13] h-full p-6 flex flex-col justify-between border-l border-white/10"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-bold gold-gradient-text">AVA NAVIGATION</span>
                  <button onClick={() => setMobileMenuOpen(false)}>
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex flex-col gap-3.5 text-sm text-slate-300">
                  <a href="#sandbox" onClick={() => setMobileMenuOpen(false)}>01. Neural Voice Sandbox →</a>
                  <a href="#solutions" onClick={() => setMobileMenuOpen(false)}>02. 25-AI Portfolio →</a>
                  <a href="#pilot" onClick={() => setMobileMenuOpen(false)}>03. $499 Pilot &amp; Retainers →</a>
                  <a href="#roi" onClick={() => setMobileMenuOpen(false)}>04. Enterprise ROI Simulator →</a>
                  <a href="#global" onClick={() => setMobileMenuOpen(false)}>05. Sovereign Global Desks →</a>
                  <div className="pt-2 mt-1 border-t border-white/10 flex flex-col gap-3">
                    <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="text-amber-300">About Us →</Link>
                    <Link href="/team" onClick={() => setMobileMenuOpen(false)} className="text-amber-300">Core Team →</Link>
                    <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="text-amber-300">Contact Us →</Link>
                  </div>
                </div>
              </div>
              <div className="space-y-2.5">
                <select
                  aria-label="Region and Currency"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200"
                >
                  <option value="USD" className="bg-[#0B0D13]">USA (USD $)</option>
                  <option value="GBP" className="bg-[#0B0D13]">UK (GBP £)</option>
                  <option value="EUR" className="bg-[#0B0D13]">EU (EUR €)</option>
                  <option value="AED" className="bg-[#0B0D13]">UAE &amp; GCC (AED)</option>
                  <option value="INR" className="bg-[#0B0D13]">India (INR ₹)</option>
                </select>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setActiveModal('billing');
                  }}
                  className="w-full py-2.5 rounded-xl border border-white/10 text-xs font-medium"
                >
                  Wire &amp; Billing
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setActiveModal('demo');
                  }}
                  className="w-full py-2.5 rounded-xl gold-btn text-xs"
                >
                  Book Executive Demo
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="relative max-w-7xl mx-auto px-4 pt-16 pb-20 grid lg:grid-cols-12 gap-12 items-center overflow-hidden">
          <NeuralCanvas />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-amber-300/90">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              AVA &bull; Enterprise AI &amp; Cloud SaaS
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.08]">
              Engineering Tomorrow&apos;s{' '}
              <span className="animate-text-shimmer">Intelligence</span> for Global Enterprises.
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Autonomous Neural Voice Agents, Sovereign Private LLMs, and Hyper-Scalable Cloud
              SaaS—engineered in India for global enterprises across North America, Europe, and the GCC.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#sandbox"
                className="cyan-btn px-4 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-xs inline-flex items-center gap-1.5 shadow-lg shadow-sky-500/15"
              >
                <Phone className="w-3.5 h-3.5" />
                Test 10-Second AI Voice Agent
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveModal('billing')}
                className="gold-btn px-4 py-2.5 rounded-xl text-xs inline-flex items-center gap-1.5 shadow-lg shadow-amber-500/15"
              >
                Start $499 7-Day Pilot →
              </motion.button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10 text-[11px] font-mono text-slate-400">
              <div>
                <div className="text-slate-200 font-semibold">GDPR &amp; EU AI Act</div>
                <div className="text-[10px] text-slate-500">Aligned</div>
              </div>
              <div>
                <div className="text-slate-200 font-semibold">HIPAA BAA</div>
                <div className="text-[10px] text-slate-500">Zero-Retention</div>
              </div>
              <div>
                <div className="text-slate-200 font-semibold">India DPDP &amp; TCPA</div>
                <div className="text-[10px] text-slate-500">Compliant</div>
              </div>
              <div>
                <div className="text-emerald-400 font-semibold">{CURRENCY_CONFIG[currency].deskLabel}</div>
                <div className="text-[10px] text-slate-500">Active Desk</div>
              </div>
            </div>
          </motion.div>

          {/* Animated 5-Slide Pillar Card with 3D Tilt & Conic Border Beam */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            style={{ perspective: 1000 }}
            className="lg:col-span-5 relative"
          >
            <div
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setHeroTilt({
                  rx: (0.5 - (e.clientY - r.top) / r.height) * 8,
                  ry: ((e.clientX - r.left) / r.width - 0.5) * 8,
                });
              }}
              onMouseLeave={() => setHeroTilt({ rx: 0, ry: 0 })}
              style={{
                transform: `rotateX(${heroTilt.rx}deg) rotateY(${heroTilt.ry}deg)`,
                transition: 'transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="hero-border-beam rounded-3xl p-[1px] shadow-2xl will-change-transform"
            >
              <div className="relative z-10 rounded-[23px] bg-[#0B0D13]/95 backdrop-blur-xl p-7 space-y-5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-mono text-amber-400">{currentSlide.badge}</span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() =>
                    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                  className="p-1.5 rounded-lg border border-white/10 hover:border-amber-400 transition"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setAutoplay(!autoplay)}
                  className="p-1.5 rounded-lg border border-white/10 hover:border-amber-400 transition"
                >
                  {autoplay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                  className="p-1.5 rounded-lg border border-white/10 hover:border-amber-400 transition"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-3 min-h-[165px]"
              >
                <h2 className="text-xl font-bold leading-snug">{currentSlide.title}</h2>
                <p className="text-sm text-slate-300 leading-relaxed">{currentSlide.desc}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {currentSlide.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-300 border border-sky-500/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <a
              href={currentSlide.href}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300"
            >
              {currentSlide.cta} <ArrowRight className="w-4 h-4" />
            </a>

            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setSlideIdx(idx)}
                  className={`relative text-[11px] px-2.5 py-1 rounded-lg transition ${
                    idx === slideIdx
                      ? 'text-black font-bold'
                      : 'bg-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  {idx === slideIdx && (
                    <motion.span
                      layoutId="hero-pill-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-amber-400 -z-0"
                    />
                  )}
                  <span className="relative z-10">{s.pill}</span>
                </button>
              ))}
            </div>
            {autoplay && (
              <div className="h-[2px] w-full rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  key={slideIdx}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 6, ease: 'linear' }}
                  className="h-full w-full origin-left bg-gradient-to-r from-amber-400 to-sky-400"
                />
              </div>
            )}
              </div>
            </div>
          </motion.div>
        </section>

        {/* Animated Scroll-to-Explore Indicator */}
        <div className="flex justify-center pb-8">
          <motion.a
            href="#sandbox"
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-[11px] font-mono text-slate-400 hover:text-amber-300 hover:border-amber-400/40 transition"
          >
            <span>SCROLL TO EXPLORE ARCHITECTURE</span>
            <span className="text-amber-400">↓</span>
          </motion.a>
        </div>

        {/* Enterprise Telemetry Strip */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto px-4 pb-12"
        >
          <ArchitecturePipeline />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md p-5">
            <div>
              <div className="text-[11px] font-mono text-slate-400 uppercase flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Edge Voice Latency
              </div>
              <div className="text-2xl font-bold tabular-nums text-sky-400 mt-0.5">
                <AnimatedNumber
                  value={parseInt(settingsMap.edge_latency_ms || '312', 10) || 312}
                  suffix="ms"
                />
              </div>
            </div>
            <div>
              <div className="text-[11px] font-mono text-slate-400 uppercase">Ticket Containment</div>
              <div className="text-2xl font-bold tabular-nums text-emerald-400 mt-0.5">
                <AnimatedNumber value={84.0} decimals={1} suffix="%" />
              </div>
            </div>
            <div>
              <div className="text-[11px] font-mono text-slate-400 uppercase flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                Production Blueprints
              </div>
              <div className="text-2xl font-bold tabular-nums text-amber-400 mt-0.5">
                <AnimatedNumber value={initialSolutions.length} suffix=" Active" />
              </div>
            </div>
            <div>
              <div className="text-[11px] font-mono text-slate-400 uppercase">Export Governance</div>
              <div className="text-2xl font-bold tabular-nums text-white mt-0.5">0% GST LUT</div>
            </div>
          </div>

          {/* Infinite Enterprise Stack & Compliance Marquee */}
          <div className="mt-4 overflow-hidden rounded-xl border border-white/5 bg-black/40 py-2.5">
            <div className="animate-marquee gap-8 text-[11px] font-mono text-slate-400 uppercase tracking-widest">
              {[
                'GDPR & EU AI ACT ALIGNED',
                'HIPAA ZERO-RETENTION',
                'INDIA DPDP & TCPA READY',
                'LANGGRAPH + MCP ORCHESTRATION',
                'DEEPGRAM NOVA-2 + ELEVENLABS',
                'AIR-GAPPED QDRANT RAG',
                '0% GST EXPORT LUT',
                'SOC2 / ISO-27001 CONTROLS',
                'GDPR & EU AI ACT ALIGNED',
                'HIPAA ZERO-RETENTION',
                'INDIA DPDP & TCPA READY',
                'LANGGRAPH + MCP ORCHESTRATION',
                'DEEPGRAM NOVA-2 + ELEVENLABS',
                'AIR-GAPPED QDRANT RAG',
                '0% GST EXPORT LUT',
                'SOC2 / ISO-27001 CONTROLS',
              ].map((item, i) => (
                <span key={i} className="inline-flex items-center gap-3 whitespace-nowrap">
                  <span className="w-1 h-1 rounded-full bg-amber-400" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Module 1: Interactive Neural Voice Sandbox */}
        <section id="sandbox" className="max-w-7xl mx-auto px-4 py-16 border-t border-white/5">
          <div className="mb-8">
            <span className="text-xs font-mono text-sky-400 uppercase tracking-widest">
              Module 01 • Live Telephony &amp; Browser TTS
            </span>
            <h2 className="text-3xl font-bold mt-1">Interactive Neural Voice Sandbox</h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 sm:p-8">
            <div className="lg:col-span-7 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Target Market &amp; Accent</label>
                  <select
                    value={market}
                    onChange={(e) => setMarket(e.target.value as 'US' | 'EU' | 'GCC' | 'IN')}
                    className="w-full rounded-xl bg-[#0B0D13] border border-white/10 px-3.5 py-2.5 text-sm"
                  >
                    <option value="US">USA / Canada (+1)</option>
                    <option value="EU">UK &amp; Europe (+44 / +49)</option>
                    <option value="GCC">Middle East (+971 / +966)</option>
                    <option value="IN">India (+91)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Enterprise Use Case</label>
                  <select
                    value={useCase}
                    onChange={(e) =>
                      setUseCase(e.target.value as 'saas' | 'realestate' | 'healthcare' | 'bfsi')
                    }
                    className="w-full rounded-xl bg-[#0B0D13] border border-white/10 px-3.5 py-2.5 text-sm"
                  >
                    <option value="saas">24/7 Executive Receptionist &amp; Demo Booking</option>
                    <option value="realestate">Luxury Real Estate Concierge</option>
                    <option value="healthcare">HIPAA Clinic Appointment Triage</option>
                    <option value="bfsi">BFSI &amp; Wealth Management Advisory Desk</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-12 gap-3">
                <div className="col-span-4 sm:col-span-3">
                  <label className="block text-xs text-slate-400 mb-1.5">Code</label>
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="w-full rounded-xl bg-[#0B0D13] border border-white/10 px-3 py-2.5 text-sm"
                  >
                    <option value="+1">+1</option>
                    <option value="+44">+44</option>
                    <option value="+49">+49</option>
                    <option value="+91">+91</option>
                    <option value="+971">+971</option>
                  </select>
                </div>
                <div className="col-span-8 sm:col-span-9">
                  <label className="block text-xs text-slate-400 mb-1.5">Mobile Number (OTP Verified)</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 4155550199"
                    className="w-full rounded-xl bg-[#0B0D13] border border-white/10 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <label className="flex items-start gap-2.5 text-xs text-slate-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 rounded border-white/20"
                />
                <span>
                  I consent to receive an automated AI voice call &amp; SMS OTP in compliance with
                  TCPA, GDPR, and India TRAI DND (5-second AI disclosure).
                </span>
              </label>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleBrowserVoice}
                  className={`px-4 py-2.5 rounded-xl border text-sm font-semibold inline-flex items-center gap-2 transition ${
                    isSpeaking
                      ? 'border-red-500/40 bg-red-500/15 text-red-300 hover:bg-red-500/25'
                      : 'border-sky-500/40 bg-sky-500/10 text-sky-300 hover:bg-sky-500/20'
                  }`}
                >
                  <Volume2 className="w-4 h-4" />
                  {isSpeaking ? 'Stop Voice Preview' : 'Free Browser Voice Preview'}
                </button>
                <button
                  type="button"
                  disabled={sandboxLoading}
                  onClick={handleSendOtp}
                  className="gold-btn px-4 py-2.5 rounded-xl text-sm inline-flex items-center gap-2 disabled:opacity-50"
                >
                  <Phone className="w-4 h-4" />
                  {sandboxLoading ? 'Dispatching...' : 'Call My Phone (OTP Verified)'}
                </button>
              </div>

              {otpSessionId && (
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    maxLength={4}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    placeholder="4-Digit OTP"
                    className="w-36 rounded-lg bg-[#0B0D13] border border-white/10 px-3 py-2 text-sm font-mono tracking-widest"
                  />
                  <button
                    type="button"
                    onClick={handleVerifyOtp}
                    className="px-4 py-2 rounded-lg bg-emerald-400 text-slate-950 font-bold text-sm"
                  >
                    Verify &amp; Call Now
                  </button>
                  {demoOtpHint && (
                    <span className="text-xs font-mono text-amber-300">
                      Sandbox Code: {demoOtpHint}
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#0B0D13] border border-white/10 p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                <span className="font-mono flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-emerald-400" />
                  NEURAL TELEMETRY
                </span>
                <span className="text-emerald-400 font-mono">
                  {isSpeaking ? '● SPEAKING' : '● READY'}
                </span>
              </div>

              {/* Interactive 3D Liquid Voice Orb */}
              <div className="flex flex-col items-center justify-center my-1">
                <VoiceOrb active={isSpeaking || Boolean(otpSessionId)} />
                <div className="flex items-center justify-center gap-1 h-5 mt-1">
                  {[0.4, 0.85, 0.55, 1, 0.65, 0.9, 0.45, 0.75, 0.5, 0.85].map((h, i) => (
                    <motion.div
                      key={i}
                      animate={
                        isSpeaking
                          ? { scaleY: [0.3, h, 0.3] }
                          : { scaleY: 0.25 }
                      }
                      transition={{
                        repeat: isSpeaking ? Infinity : 0,
                        duration: 0.55,
                        delay: i * 0.05,
                      }}
                      className="w-1 h-5 rounded-full bg-gradient-to-t from-sky-400 to-amber-300 origin-center"
                    />
                  ))}
                </div>
              </div>

              <div className="font-mono text-xs leading-relaxed text-slate-300 bg-black/50 p-4 rounded-xl border border-white/5 min-h-[110px]">
                {sandboxLog}
              </div>
            </div>
          </div>
        </section>

        {/* Module 2: 25-Solution Enterprise Architecture */}
        <section id="solutions" className="max-w-7xl mx-auto px-4 py-16 border-t border-white/5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-mono text-amber-400 uppercase tracking-widest">
                Module 02 • DB-Driven Enterprise Catalog
              </span>
              <h2 className="text-3xl font-bold mt-1">25-Solution Enterprise Architecture</h2>
            </div>

            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 25 solutions (Voice, RAG, HIPAA, FinOps)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {PILLAR_TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setPillarFilter(tab.key)}
                className={`relative px-4 py-2 rounded-xl text-xs font-semibold transition ${
                  pillarFilter === tab.key
                    ? 'text-slate-950'
                    : 'bg-white/5 border border-white/10 text-slate-300 hover:border-amber-400/40'
                }`}
              >
                {pillarFilter === tab.key && (
                  <motion.span
                    layoutId="solution-tab-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 -z-0"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSolutions.map((sol, idx) => (
              <motion.div
                key={sol.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.3) }}
                whileHover={{ y: -4 }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
                }}
                className="solution-spotlight-card rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.05] hover:border-amber-500/40 p-5 flex flex-col justify-between transition"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="font-mono text-amber-400">
                      #{String(sol.number).padStart(2, '0')} • {sol.category}
                    </span>
                    <span className="text-slate-400">{sol.deploymentWindow}</span>
                  </div>
                  <h3 className="font-bold text-base mb-2">{sol.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {sol.description}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedSolution(sol)}
                  className="text-xs font-semibold text-sky-400 hover:text-sky-300 inline-flex items-center gap-1"
                >
                  Inspect Blueprint <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Module 3: Pricing, $499 Pilot & Auto-Pilot Dispatch */}
        <section id="pilot" className="max-w-7xl mx-auto px-4 py-16 border-t border-white/5">
          <div className="mb-8">
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">
              Module 03 • Global Treasury &amp; Engagement
            </span>
            <h2 className="text-3xl font-bold mt-1">Transparent Enterprise Engagement</h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 rounded-3xl border border-amber-500/30 bg-gradient-to-b from-amber-500/10 to-transparent p-6 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono text-amber-400 mb-2">RAPID VALIDATION</div>
                <h3 className="text-2xl font-bold">7-Day Live Enterprise Pilot</h3>
                <div className="text-4xl font-extrabold gold-gradient-text my-4">$499</div>
                <ul className="space-y-2 text-xs text-slate-300 mb-6">
                  <li>✓ Instant checkout via Card, Apple Pay, or UPI</li>
                  <li>✓ 100% credited toward $3,500+/mo retainer</li>
                  <li>✓ Full NDA &amp; zero-retention sandbox</li>
                </ul>
              </div>
              <button
                onClick={() => setActiveModal('billing')}
                className="w-full gold-btn py-3 rounded-xl text-sm"
              >
                ⚡ Pay $499 &amp; Start Pilot Now
              </button>
            </div>

            <div className="lg:col-span-4 rounded-3xl border border-white/10 bg-white/[0.03] p-6 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono text-sky-400 mb-2">DEDICATED POD</div>
                <h3 className="text-2xl font-bold">Enterprise AI Retainer Pod</h3>
                <div className="text-4xl font-extrabold my-4">
                  $3,500+ <span className="text-sm font-normal text-slate-400">/ mo</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-300 mb-6">
                  <li>✓ Dedicated Senior AI Architect &amp; Engineers</li>
                  <li>✓ US ACH, UK GBP, EU SEPA IBAN &amp; HDFC e-FIRA</li>
                  <li>✓ 0% GST Export LUT &amp; IRS Form W-8BEN-E</li>
                </ul>
              </div>
              <button
                onClick={() => setActiveModal('billing')}
                className="w-full py-3 rounded-xl border border-white/10 hover:border-amber-400 text-sm font-semibold transition"
              >
                🏦 View Wire, Skydo ACH/IBAN &amp; W-8BEN-E
              </button>
            </div>

            <div className="lg:col-span-4 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <div className="text-xs font-mono text-emerald-400 mb-2">24/7 AUTO-PILOT DISPATCH</div>
              <h3 className="text-xl font-bold mb-2">Book Demo or Auto-Invoice</h3>
              <p className="text-xs text-slate-300 mb-4">
                Submit your corporate details for instant CRM routing and automated briefing dispatch.
              </p>
              <form onSubmit={handleAutoPilotSubmit} className="space-y-3">
                <input
                  type="text"
                  required
                  value={autoPilotName}
                  onChange={(e) => setAutoPilotName(e.target.value)}
                  placeholder="Full Name & Title"
                  className="w-full rounded-xl bg-[#0B0D13] border border-white/10 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="email"
                  required
                  value={autoPilotEmail}
                  onChange={(e) => setAutoPilotEmail(e.target.value)}
                  placeholder="Corporate Email"
                  className="w-full rounded-xl bg-[#0B0D13] border border-white/10 px-3.5 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  disabled={autoPilotLoading}
                  className="w-full py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-sm transition inline-flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {autoPilotLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                  {autoPilotLoading ? 'Dispatching...' : 'Schedule & Dispatch →'}
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Module 4: Enterprise ROI Simulator */}
        <section id="roi" className="max-w-7xl mx-auto px-4 py-16 border-t border-white/5">
          <div className="mb-8">
            <span className="text-xs font-mono text-amber-400 uppercase tracking-widest">
              Module 04 • Multi-Currency Financial Modeling
            </span>
            <h2 className="text-3xl font-bold mt-1">Enterprise ROI Simulator</h2>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Monthly Inbound / Outbound Interactions</span>
                  <span className="font-mono font-bold text-amber-400">
                    {callsPerMonth.toLocaleString('en-US')} calls/mo
                  </span>
                </div>
                <input
                  type="range"
                  min={2000}
                  max={60000}
                  step={1000}
                  value={callsPerMonth}
                  onChange={(e) => setCallsPerMonth(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Current Operations / SDR / Support Team Size</span>
                  <span className="font-mono font-bold text-sky-400">{teamSize} FTEs</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={40}
                  step={1}
                  value={teamSize}
                  onChange={(e) => setTeamSize(Number(e.target.value))}
                  className="w-full accent-sky-400"
                />
              </div>
            </div>

            <div className="lg:col-span-6 grid sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-[#0B0D13] border border-amber-500/30 sm:col-span-3">
                <div className="text-xs text-slate-400">Projected Annual Net Savings ({currency})</div>
                <div className="text-3xl font-extrabold gold-gradient-text mt-1">
                  {annualSavingsFormatted}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-[#0B0D13] border border-white/10 sm:col-span-2">
                <div className="text-xs text-slate-400">Autonomous Containment</div>
                <div className="text-lg font-bold text-emerald-400 mt-1">84% Tier-1 &amp; 2</div>
              </div>
              <div className="p-4 rounded-2xl bg-[#0B0D13] border border-white/10">
                <div className="text-xs text-slate-400">Latency</div>
                <div className="text-lg font-bold text-sky-400 mt-1">312ms</div>
              </div>
            </div>
          </div>
        </section>

        {/* Module 5: Sovereign Global Desks */}
        <section id="global" className="max-w-7xl mx-auto px-4 py-16 border-t border-white/5">
          <div className="mb-8">
            <span className="text-xs font-mono text-sky-400 uppercase tracking-widest">
              Module 05 • 24/7 Follow-The-Sun Delivery
            </span>
            <h2 className="text-3xl font-bold mt-1">Sovereign Global Desks</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0 }}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] hover:border-amber-500/35 p-5 space-y-2 transition"
            >
              <div className="text-xs font-mono text-amber-400">🇮🇳 GLOBAL INNOVATION HUB</div>
              <h3 className="font-bold">Unit 5B-0710, 7th Floor, Block 5B (Central Tower)</h3>
              <p className="text-xs text-slate-400">Ecospace Business Towers, Action Area II, New Town, Kolkata – 700160, India</p>
              <div className="font-mono text-xs text-emerald-400 pt-2">IST: {clocks.ist}</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.06 }}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] hover:border-sky-500/35 p-5 space-y-2 transition"
            >
              <div className="text-xs font-mono text-sky-400">🇺🇸 NORTH AMERICA DESK</div>
              <h3 className="font-bold">USA &amp; Canada</h3>
              <p className="text-xs text-slate-400">Enterprise Remote Delivery</p>
              <div className="font-mono text-xs text-emerald-400 pt-2">EST: {clocks.est}</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.12 }}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] hover:border-sky-500/35 p-5 space-y-2 transition"
            >
              <div className="text-xs font-mono text-sky-400">🇬🇧 🇪🇺 UK &amp; EUROPE DESK</div>
              <h3 className="font-bold">London &amp; Frankfurt</h3>
              <p className="text-xs text-slate-400">EU AI Act &amp; GDPR Desk</p>
              <div className="font-mono text-xs text-emerald-400 pt-2">GMT: {clocks.gmt}</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.18 }}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] hover:border-emerald-500/35 p-5 space-y-2 transition"
            >
              <div className="text-xs font-mono text-emerald-400">🇦🇪 🇸🇦 GCC MIDDLE EAST</div>
              <h3 className="font-bold">Dubai &amp; Riyadh</h3>
              <a
                href={settingsMap.gcc_whatsapp_url || 'https://wa.me/'}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-emerald-400 hover:underline block"
              >
                💬 GCC WhatsApp Concierge →
              </a>
              <div className="font-mono text-xs text-emerald-400 pt-2">GST: {clocks.gst}</div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#040406] pt-14 pb-20 sm:pb-10 px-4 text-xs text-slate-400">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/5">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <img
                src="/ava-logo.jpg"
                alt="AVA by AVATEK Global Technologies Private Limited"
                className="w-9 h-9 rounded-xl object-cover border border-amber-500/40 shrink-0"
              />
              <span className="font-bold text-white text-sm tracking-wide">
                AVATEK Global Technologies Private Limited
              </span>
            </div>
            <p className="leading-relaxed">
              Unit 5B-0710, 7th Floor, Block 5B (Central Tower), Ecospace Business Towers, Action Area II, New Town, Kolkata – 700160, India
            </p>
            <p className="font-mono text-[11px] text-slate-400">CIN: U62099WB2026PTC290331</p>
            <p className="font-mono text-[11px] text-emerald-400">● 24/7 NOC &amp; Global Delivery</p>
          </div>

          <div className="space-y-2.5">
            <div className="font-semibold text-white uppercase tracking-wider text-[11px]">
              Platform
            </div>
            <div className="flex flex-col gap-2">
              <a href="#sandbox" className="hover:text-amber-300 transition">Neural Voice Sandbox</a>
              <a href="#solutions" className="hover:text-amber-300 transition">25-AI Enterprise Portfolio</a>
              <a href="#pilot" className="hover:text-amber-300 transition">$499 7-Day Live Pilot</a>
              <a href="#roi" className="hover:text-amber-300 transition">Enterprise ROI Simulator</a>
              <Link href="/about" className="hover:text-amber-300 transition">About Us</Link>
              <Link href="/team" className="hover:text-amber-300 transition">Core Team</Link>
              <Link href="/contact" className="hover:text-amber-300 transition">Contact Us</Link>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="font-semibold text-white uppercase tracking-wider text-[11px]">
              Engage With Us
            </div>
            <div className="flex flex-col gap-1.5 font-mono text-[11px]">
              <a href="mailto:sales@avatek.ai" className="hover:text-amber-300 transition">sales@avatek.ai</a>
              <a href="mailto:global@avatek.ai" className="hover:text-amber-300 transition">global@avatek.ai</a>
              <a href="mailto:enterprise@avatek.ai" className="hover:text-amber-300 transition">enterprise@avatek.ai</a>
              <a href="mailto:finance@avatek.ai" className="hover:text-amber-300 transition">finance@avatek.ai</a>
              <a href="mailto:legal@avatek.ai" className="hover:text-amber-300 transition">legal@avatek.ai</a>
              <a href="mailto:noc@avatek.ai" className="hover:text-amber-300 transition">noc@avatek.ai</a>
            </div>
          </div>

          <div className="space-y-3">
            <div className="font-semibold text-white uppercase tracking-wider text-[11px]">
              Start Engagement
            </div>
            <div className="flex flex-col gap-2.5">
              <button
                onClick={() => setActiveModal('billing')}
                className="gold-btn px-4 py-2.5 rounded-xl text-xs text-center inline-flex items-center justify-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5 text-black fill-black" />
                $499 7-Day Pilot Checkout
              </button>
              <button
                onClick={() => setActiveModal('demo')}
                className="px-4 py-2.5 rounded-xl border border-white/10 hover:border-amber-400 text-white text-xs transition"
              >
                Book Executive Demo
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
          <span>© 2026–2027 AVATEK Global Technologies Private Limited (CIN: U62099WB2026PTC290331). All Rights Reserved.</span>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-amber-300 transition">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-amber-300 transition">Terms of Service</Link>
            <Link href="/refund-policy" className="hover:text-amber-300 transition">Refund Policy</Link>
          </div>
          <span className="font-mono">GDPR • HIPAA • INDIA DPDP • 0% GST EXPORT LUT</span>
        </div>
      </footer>

      {/* Floating Quick Action Pill */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/80 backdrop-blur-xl p-1 shadow-2xl"
      >
        <a
          href="#"
          className="px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-mono text-slate-300 hover:text-white hover:bg-white/10 transition"
        >
          ↑ Top
        </a>
        <button
          onClick={() => setActiveModal('demo')}
          className="gold-btn px-3 py-1 rounded-full text-[10px] sm:text-[11px]"
        >
          Book Demo
        </button>
      </motion.div>

      {/* Solution Blueprint Modal */}
      <AnimatePresence>
        {selectedSolution && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#0B0D13] border border-white/10 rounded-3xl max-w-xl w-full p-6 space-y-4 shadow-2xl"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-mono text-amber-400">
                    SOLUTION #{String(selectedSolution.number).padStart(2, '0')} • {selectedSolution.category}
                  </span>
                  <h3 className="text-xl font-bold mt-1">{selectedSolution.title}</h3>
                </div>
                <button onClick={() => setSelectedSolution(null)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-slate-300">{selectedSolution.description}</p>
              <div className="p-4 rounded-2xl bg-black/40 border border-white/5 text-xs space-y-2">
                <div><strong className="text-sky-400">Core Reference Stack:</strong> {selectedSolution.stack}</div>
                <div><strong className="text-amber-400">Deployment Window:</strong> {selectedSolution.deploymentWindow}</div>
                <div><strong className="text-emerald-400">Governance:</strong> {selectedSolution.compliance}</div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => {
                    setSelectedSolution(null);
                    setActiveModal('billing');
                  }}
                  className="gold-btn px-4 py-2.5 rounded-xl text-xs"
                >
                  ⚡ Start $499 7-Day Live Pilot
                </button>
                <button
                  onClick={() => {
                    setDemoObjective(`Custom Proposal: ${selectedSolution.title}`);
                    setSelectedSolution(null);
                    setActiveModal('demo');
                  }}
                  className="px-4 py-2.5 rounded-xl border border-white/10 text-xs font-semibold"
                >
                  Request Custom Architecture Proposal
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Billing & Global Wire Modal */}
      <AnimatePresence>
        {activeModal === 'billing' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#0B0D13] border border-white/10 rounded-3xl max-w-xl w-full p-6 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Landmark className="w-5 h-5 text-amber-400" />
                  Billing, $499 Pilot &amp; Global Wire Portal
                </h3>
                <button onClick={() => setActiveModal(null)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-3 text-xs">
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/10">
                  <div className="font-bold text-amber-400 mb-1">Skydo USD ACH</div>
                  <div className="font-mono text-slate-300">{settingsMap.skydo_usd_ach}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/10">
                  <div className="font-bold text-sky-400 mb-1">Skydo GBP / EUR SEPA IBAN</div>
                  <div className="font-mono text-slate-300">{settingsMap.skydo_eur_iban}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/10">
                  <div className="font-bold text-emerald-400 mb-1">HDFC EEFC / SWIFT &amp; Export LUT</div>
                  <div className="font-mono text-slate-300">{settingsMap.hdfc_swift_wire}</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => {
                    setDemoObjective('$499 7-Day Live Enterprise Pilot');
                    setActiveModal('demo');
                  }}
                  className="gold-btn px-4 py-2.5 rounded-xl text-xs"
                >
                  Register $499 Pilot Checkout →
                </button>
                <a
                  href="mailto:finance@avatek.ai?subject=Request%20IRS%20Form%20W-8BEN-E"
                  className="px-4 py-2.5 rounded-xl border border-white/10 text-xs font-semibold"
                >
                  Request Signed IRS Form W-8BEN-E →
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Executive Demo Modal */}
      <AnimatePresence>
        {activeModal === 'demo' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#0B0D13] border border-white/10 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold">Book Executive Demo</h3>
                <button onClick={() => setActiveModal(null)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleDemoSubmit} className="space-y-3">
                <input
                  type="text"
                  required
                  value={demoName}
                  onChange={(e) => setDemoName(e.target.value)}
                  placeholder="Full Name & Title"
                  className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="email"
                  required
                  value={demoEmail}
                  onChange={(e) => setDemoEmail(e.target.value)}
                  placeholder="Corporate Email"
                  className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2.5 text-sm"
                />
                <select
                  value={demoObjective}
                  onChange={(e) => setDemoObjective(e.target.value)}
                  className="w-full rounded-xl bg-[#0B0D13] border border-white/10 px-3.5 py-2.5 text-sm text-slate-100"
                >
                  <option value="24/7 Autonomous Voice Agents" className="bg-[#0B0D13]">24/7 Autonomous Voice Agents</option>
                  <option value="Sovereign Private LLM / Air-Gapped RAG" className="bg-[#0B0D13]">Sovereign Private LLM / Air-Gapped RAG</option>
                  <option value="AVA Enterprise SaaS / Dedicated AI Pod ($3,500+/mo)" className="bg-[#0B0D13]">
                    AVA Enterprise SaaS / Dedicated AI Pod ($3,500+/mo)
                  </option>
                  <option value="$499 7-Day Live Enterprise Pilot" className="bg-[#0B0D13]">$499 7-Day Live Enterprise Pilot</option>
                </select>
                <button
                  type="submit"
                  disabled={demoLoading}
                  className="w-full gold-btn py-3 rounded-xl text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {demoLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                  {demoLoading ? 'Scheduling...' : 'Confirm Executive Briefing'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
