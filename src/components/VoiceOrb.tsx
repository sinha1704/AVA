'use client';

import React, { useEffect, useRef } from 'react';

export default function VoiceOrb({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 148;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    let rafId = 0;
    let t = 0;

    const draw = () => {
      t += active ? 0.055 : 0.018;
      ctx.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2;
      const baseR = active ? 36 : 30;

      // Soft radial core glow
      const coreGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, baseR + 24);
      coreGrad.addColorStop(0, active ? 'rgba(247, 225, 160, 0.9)' : 'rgba(212, 175, 55, 0.55)');
      coreGrad.addColorStop(0.45, active ? 'rgba(56, 189, 248, 0.45)' : 'rgba(56, 189, 248, 0.22)');
      coreGrad.addColorStop(1, 'rgba(6, 7, 10, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR + 24, 0, Math.PI * 2);
      ctx.fill();

      // 3 liquid harmonic wave rings (golden + cyan)
      const rings = [
        { color: 'rgba(247, 225, 160, 0.85)', freq: 3, amp: active ? 7.5 : 2.2, phase: 0, width: 1.8 },
        { color: 'rgba(56, 189, 248, 0.8)', freq: 4, amp: active ? 6.5 : 2.0, phase: 2.1, width: 1.5 },
        { color: 'rgba(16, 185, 129, 0.55)', freq: 5, amp: active ? 5.0 : 1.4, phase: 4.2, width: 1.2 },
      ];

      rings.forEach((ring) => {
        ctx.beginPath();
        const steps = 90;
        for (let i = 0; i <= steps; i++) {
          const angle = (i / steps) * Math.PI * 2;
          const wave =
            Math.sin(angle * ring.freq + t + ring.phase) * ring.amp +
            Math.cos(angle * (ring.freq - 1) - t * 1.3) * (ring.amp * 0.45);
          const r = baseR + wave;
          const x = cx + Math.cos(angle) * r;
          const y = cy + Math.sin(angle) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = ring.width;
        ctx.stroke();
      });

      // Inner bright nucleus
      ctx.beginPath();
      ctx.arc(cx, cy, active ? 7 + Math.sin(t * 2) * 1.8 : 5.5, 0, Math.PI * 2);
      ctx.fillStyle = active ? '#F7E1A0' : 'rgba(247, 225, 160, 0.78)';
      ctx.fill();

      rafId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(rafId);
  }, [active]);

  return (
    <div className="relative flex items-center justify-center h-[148px] w-full select-none">
      <div
        className={`pointer-events-none absolute w-28 h-28 rounded-full border border-amber-400/20 orb-breathe ${
          active ? 'opacity-100' : 'opacity-40'
        }`}
      />
      <canvas
        ref={canvasRef}
        className="w-[148px] h-[148px] will-change-transform"
        aria-label={active ? 'Active AI voice visualizer' : 'Standby AI voice orb'}
      />
    </div>
  );
}
