'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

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
}

const ACCENT_STYLES: Record<
  TeamMember['accent'],
  {
    ring: string;
    glow: string;
    text: string;
    badge: string;
    core: string;
  }
> = {
  gold: {
    ring: '#F7E1A0',
    glow: 'from-amber-400/35 via-amber-500/15 to-transparent',
    text: 'text-amber-300',
    badge: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
    core: 'from-amber-200 via-amber-400 to-amber-700',
  },
  cyan: {
    ring: '#38BDF8',
    glow: 'from-sky-400/35 via-sky-500/15 to-transparent',
    text: 'text-sky-300',
    badge: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
    core: 'from-sky-200 via-sky-400 to-blue-700',
  },
  emerald: {
    ring: '#10B981',
    glow: 'from-emerald-400/35 via-emerald-500/15 to-transparent',
    text: 'text-emerald-300',
    badge: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    core: 'from-emerald-200 via-emerald-400 to-teal-700',
  },
  purple: {
    ring: '#A78BFA',
    glow: 'from-violet-400/35 via-violet-500/15 to-transparent',
    text: 'text-violet-300',
    badge: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
    core: 'from-violet-200 via-violet-400 to-purple-700',
  },
};

export default function TeamCard3D({
  member,
  index,
}: {
  member: TeamMember;
  index: number;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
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

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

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
        onMouseMove={handleMove}
        onMouseLeave={resetTilt}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 0.18s cubic-bezier(0.22, 1, 0.36, 1)',
          transformStyle: 'preserve-3d',
        }}
        className="solution-spotlight-card h-full rounded-3xl border border-white/10 bg-white/[0.03] hover:border-amber-400/40 backdrop-blur-xl p-6 flex flex-col justify-between shadow-2xl shadow-black/40 will-change-transform"
      >
        <div className="space-y-4">
          {/* 3D Animated AI Avatar Orb */}
          <div className="relative flex items-center justify-center py-3">
            <div
              className={`pointer-events-none absolute w-28 h-28 rounded-full bg-gradient-radial ${style.glow} blur-xl orb-breathe`}
            />
            <div className="relative w-24 h-24 flex items-center justify-center">
              <motion.svg
                viewBox="0 0 100 100"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 18 + index * 3, ease: 'linear' }}
                className="absolute inset-0 w-full h-full opacity-75"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="46"
                  fill="none"
                  stroke={style.ring}
                  strokeWidth="1.2"
                  strokeDasharray="10 6"
                  strokeOpacity="0.65"
                />
                <polygon
                  points="50,12 83,31 83,69 50,88 17,69 17,31"
                  fill="none"
                  stroke={style.ring}
                  strokeWidth="1"
                  strokeOpacity="0.4"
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
              </div>
            </div>
          </div>

          <div className="text-center space-y-1.5">
            <span className={`inline-block text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${style.badge}`}>
              {member.division}
            </span>
            <h3 className="text-lg font-bold text-white">{member.name}</h3>
            <p className={`text-xs font-medium ${style.text}`}>{member.role}</p>
            <p className="text-xs text-slate-400 leading-relaxed pt-1">{member.bio}</p>
          </div>
        </div>

        <div className="pt-5 mt-5 border-t border-white/10 space-y-3">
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
            className="block text-center text-[11px] font-mono text-slate-400 hover:text-amber-300 transition"
          >
            {member.email}
          </a>
        </div>
      </div>
    </motion.div>
  );
}
