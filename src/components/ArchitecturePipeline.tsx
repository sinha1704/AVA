'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mic, Cpu, Database, Workflow } from 'lucide-react';

const NODES = [
  {
    id: 'voice',
    label: 'Neural Voice Edge',
    metric: '312ms Latency',
    icon: Mic,
    color: 'text-sky-400',
    dot: 'bg-sky-400',
    border: 'border-sky-500/40',
  },
  {
    id: 'mcp',
    label: 'LangGraph + MCP',
    metric: 'Agentic Router',
    icon: Cpu,
    color: 'text-amber-400',
    dot: 'bg-amber-400',
    border: 'border-amber-500/40',
  },
  {
    id: 'rag',
    label: 'Air-Gapped RAG',
    metric: 'Zero-Retention VPC',
    icon: Database,
    color: 'text-emerald-400',
    dot: 'bg-emerald-400',
    border: 'border-emerald-500/40',
  },
  {
    id: 'crm',
    label: 'Enterprise CRM / ERP',
    metric: 'Real-Time Sync',
    icon: Workflow,
    color: 'text-purple-400',
    dot: 'bg-purple-400',
    border: 'border-purple-500/40',
  },
];

export default function ArchitecturePipeline() {
  const [activeNode, setActiveNode] = useState<string>('voice');

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md p-5 mb-4">
      <div className="flex items-center justify-between mb-5">
        <span className="text-[11px] font-mono text-slate-400 uppercase tracking-widest">
          Live Cognitive Architecture Pipeline
        </span>
        <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          99.99% SLA
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 relative">
        {NODES.map((node, idx) => {
          const Icon = node.icon;
          const isActive = activeNode === node.id;
          return (
            <div key={node.id} className="relative">
              <motion.div
                onMouseEnter={() => setActiveNode(node.id)}
                whileHover={{ y: -2 }}
                className={`relative h-full rounded-xl border p-3.5 transition-colors cursor-pointer ${
                  isActive
                    ? `${node.border} bg-white/[0.06]`
                    : 'border-white/10 bg-black/30 hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${node.color}`} />
                    <span className={`w-1.5 h-1.5 rounded-full ${node.dot} animate-pulse`} />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">0{idx + 1}</span>
                </div>
                <div className="text-xs font-bold text-slate-100">{node.label}</div>
                <div className={`text-[11px] font-mono mt-0.5 ${node.color}`}>{node.metric}</div>
              </motion.div>

              {/* Glowing golden data-pulse connector (desktop horizontal) */}
              {idx < NODES.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:block pointer-events-none absolute top-1/2 -right-5 w-5 h-[2px] -translate-y-1/2 bg-white/10 overflow-hidden"
                >
                  <div
                    className="pipeline-pulse h-full w-3 rounded-full bg-gradient-to-r from-transparent via-amber-300 to-amber-500"
                    style={{ animationDelay: `${idx * 0.45}s` }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
