'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Square } from 'lucide-react';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  division: string;
  initials: string;
  avatar: string;
  email: string;
  accent: 'gold' | 'cyan' | 'emerald' | 'purple';
  bio: string;
  skills: string[];
  voiceClauses: { text: string; pauseMs: number }[];
  voiceLang: string;
  voicePitch: number;
  voiceRate: number;
}

const ACCENT_STYLES: Record<
  TeamMember['accent'],
  {
    ring: string;
    glow: string;
    text: string;
    badge: string;
    core: string;
    eq: string;
    activeBorder: string;
    btn: string;
  }
> = {
  gold: {
    ring: '#F7E1A0',
    glow: 'from-amber-400/35 via-amber-500/15 to-transparent',
    text: 'text-amber-300',
    badge: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
    core: 'from-amber-200 via-amber-400 to-amber-700',
    eq: 'from-amber-400 to-amber-200',
    activeBorder: 'border-amber-400/80 shadow-amber-500/20',
    btn: 'hover:border-amber-400/60 hover:text-amber-300',
  },
  cyan: {
    ring: '#38BDF8',
    glow: 'from-sky-400/35 via-sky-500/15 to-transparent',
    text: 'text-sky-300',
    badge: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
    core: 'from-sky-200 via-sky-400 to-blue-700',
    eq: 'from-sky-400 to-cyan-200',
    activeBorder: 'border-sky-400/80 shadow-sky-500/20',
    btn: 'hover:border-sky-400/60 hover:text-sky-300',
  },
  emerald: {
    ring: '#10B981',
    glow: 'from-emerald-400/35 via-emerald-500/15 to-transparent',
    text: 'text-emerald-300',
    badge: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    core: 'from-emerald-200 via-emerald-400 to-teal-700',
    eq: 'from-emerald-400 to-teal-200',
    activeBorder: 'border-emerald-400/80 shadow-emerald-500/20',
    btn: 'hover:border-emerald-400/60 hover:text-emerald-300',
  },
  purple: {
    ring: '#A78BFA',
    glow: 'from-violet-400/35 via-violet-500/15 to-transparent',
    text: 'text-violet-300',
    badge: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
    core: 'from-violet-200 via-violet-400 to-purple-700',
    eq: 'from-violet-400 to-fuchsia-200',
    activeBorder: 'border-violet-400/80 shadow-violet-500/20',
    btn: 'hover:border-violet-400/60 hover:text-violet-300',
  },
};

export default function TeamCard3D({
  member,
  index,
  isSpeaking,
  wordBeat,
  onStartSpeak,
  onStopSpeak,
}: {
  member: TeamMember;
  index: number;
  isSpeaking: boolean;
  wordBeat: number;
  onStartSpeak: (member: TeamMember) => void;
  onStopSpeak: () => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const style = ACCENT_STYLES[member.accent];

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 14,
    });
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const handleEnter = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      if (!isSpeaking) onStartSpeak(member);
    }, 220);
  };

  const handleLeave = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setTilt({ rx: 0, ry: 0 });
  };

  const handleToggle = () => {
    if (isSpeaking) onStopSpeak();
    else onStartSpeak(member);
  };

  // Word-synced subtle organic nod/scale on the 3D avatar while speaking
  const speakScale = isSpeaking ? (wordBeat % 2 === 0 ? 1.07 : 1.02) : 1;
  const speakNod = isSpeaking ? (wordBeat % 3 === 0 ? -3 : wordBeat % 3 === 1 ? 2 : 0) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.08, 0.35) }}
      style={{ perspective: 900 }}
      className="h-full"
    >
      <div
        onMouseEnter={handleEnter}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onClick={handleToggle}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleToggle();
          }
        }}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 0.18s cubic-bezier(0.22, 1, 0.36, 1)',
          transformStyle: 'preserve-3d',
        }}
        className={`solution-spotlight-card relative h-full rounded-3xl border bg-white/[0.03] backdrop-blur-xl p-6 flex flex-col justify-between shadow-2xl will-change-transform cursor-pointer ${
          isSpeaking
            ? `${style.activeBorder} bg-white/[0.06]`
            : 'border-white/10 hover:border-amber-400/40 shadow-black/40'
        }`}
      >
        {/* Compact professional Play/Stop icon button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleToggle();
          }}
          aria-label={isSpeaking ? `Stop ${member.name} voice intro` : `Play ${member.name} voice intro`}
          title={isSpeaking ? 'Stop voice intro' : 'Play voice intro'}
          className={`absolute top-4 right-4 z-20 w-8 h-8 rounded-full border inline-flex items-center justify-center transition ${
            isSpeaking
              ? 'border-red-500/50 bg-red-500/20 text-red-300 hover:bg-red-500/30'
              : `border-white/15 bg-black/50 text-slate-300 ${style.btn}`
          }`}
        >
          {isSpeaking ? (
            <Square className="w-3 h-3 fill-current" />
          ) : (
            <Play className="w-3.5 h-3.5 ml-0.5 fill-current" />
          )}
        </button>

        <div className="space-y-4">
          {/* 3D Animated AI Avatar Orb with word-synced movement */}
          <div className="relative flex items-center justify-center py-3">
            <div
              className={`pointer-events-none absolute w-28 h-28 rounded-full bg-gradient-radial ${style.glow} blur-xl orb-breathe ${
                isSpeaking ? 'opacity-100 scale-110' : 'opacity-55'
              }`}
            />
            <motion.div
              animate={{ scale: speakScale, rotate: speakNod }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="relative w-24 h-24 flex items-center justify-center will-change-transform"
            >
              {/* Expanding speech ripple ring */}
              {isSpeaking && (
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0.9, opacity: 0.7 }}
                  animate={{ scale: 1.38, opacity: 0 }}
                  transition={{ repeat: Infinity, duration: 1.1, ease: 'easeOut' }}
                  className="pointer-events-none absolute inset-0 rounded-full border"
                  style={{ borderColor: style.ring }}
                />
              )}

              <motion.svg
                viewBox="0 0 100 100"
                animate={{ rotate: 360 }}
                transition={{
                  repeat: Infinity,
                  duration: isSpeaking ? 4.5 : 18 + index * 3,
                  ease: 'linear',
                }}
                className="absolute inset-0 w-full h-full opacity-80"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="46"
                  fill="none"
                  stroke={style.ring}
                  strokeWidth={isSpeaking ? '1.8' : '1.2'}
                  strokeDasharray="10 6"
                  strokeOpacity="0.75"
                />
                <polygon
                  points="50,12 83,31 83,69 50,88 17,69 17,31"
                  fill="none"
                  stroke={style.ring}
                  strokeWidth="1"
                  strokeOpacity={isSpeaking ? '0.8' : '0.4'}
                />
              </motion.svg>
              <div
                className={`relative w-20 h-20 rounded-full p-[2px] bg-gradient-to-br ${style.core} shadow-lg shadow-black/50`}
                style={{ transform: 'translateZ(26px)' }}
              >
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-full h-full rounded-full object-cover bg-[#0B0D13]"
                />
                {/* Live glowing voice-waveform overlay synced to syllable cadence */}
                {isSpeaking && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-2 flex items-center justify-center gap-0.5"
                  >
                    {[0.35, 0.9, 0.6, 1, 0.45].map((h, i) => (
                      <motion.span
                        key={i}
                        animate={{
                          scaleY: [
                            0.3,
                            Math.min(1.2, h * (0.7 + ((wordBeat + i) % 3) * 0.25)),
                            0.3,
                          ],
                        }}
                        transition={{ repeat: Infinity, duration: 0.34, delay: i * 0.04 }}
                        className="w-1 h-3 rounded-full bg-white/95 shadow-[0_0_8px_rgba(255,255,255,0.9)] origin-center"
                      />
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          <div className="text-center space-y-1.5">
            <span
              className={`inline-block text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${style.badge}`}
            >
              {member.division}
            </span>
            <h3 className="text-lg font-bold text-white">{member.name}</h3>
            <p className={`text-xs font-medium ${style.text}`}>{member.role}</p>

            {/* Word-synced Equalizer */}
            <div className="flex items-center justify-center gap-1 h-5 pt-1">
              {isSpeaking ? (
                [0.45, 0.95, 0.65, 1, 0.5, 0.88, 0.4].map((h, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      scaleY: [
                        0.22,
                        Math.min(1, h * (0.75 + ((wordBeat + i) % 3) * 0.16)),
                        0.22,
                      ],
                    }}
                    transition={{ repeat: Infinity, duration: 0.42, delay: i * 0.045 }}
                    className={`w-1 h-4 rounded-full bg-gradient-to-t ${style.eq} origin-center`}
                  />
                ))
              ) : (
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                  Hover or tap to listen
                </span>
              )}
            </div>

            <p className="text-xs text-slate-400 leading-relaxed pt-1">{member.bio}</p>
          </div>
        </div>

        <div className="pt-4 mt-4 border-t border-white/10 space-y-3">
          <div className="flex flex-wrap justify-center gap-1.5">
            {member.skills.map((skill) => (
              <span
                key={skill}
                className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-300"
              >
                {skill}
              </span>
            ))}
          </div>
          <a
            href={`mailto:${member.email}`}
            onClick={(e) => e.stopPropagation()}
            className="block text-center text-[11px] font-mono text-slate-400 hover:text-amber-300 transition"
          >
            {member.email}
          </a>
        </div>
      </div>
    </motion.div>
  );
}
