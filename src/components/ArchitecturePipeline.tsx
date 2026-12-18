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
    border: 'border-sky-500/30',
  },
  {
    id: 'mcp',
    label: 'LangGraph + MCP',
    metric: 'Agentic Router',
    icon: Cpu,
    color: 'text-amber-400',
    border: 'border-amber-500/30',
  },
  {
    id: 'rag',
    label: 'Air-Gapped RAG',
    metric: 'Zero-Retention VPC',
    icon: Database,
    color: 'text-emerald-400',
    border: 'border-emerald-500/30',
  },
  {
    id: 'crm',
    label: 'Enterprise CRM / ERP',
    metric: 'Real-Time Sync',
    icon: Workflow,
    color: 'text-purple-400',
    border: 'border-purple-500/30',
  },
];

export default function ArchitecturePipeline() {
  const [activeNode, setActiveNode] = useState<string>('voice');

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md p-5 mb-4">
      <div className="flex items-center justify-between mb-4">
        <span className="text-[11px] font-mono text-slate-400 uppercase tracking-widest">
          Live Cognitive Architecture Pipeline
        </span>
        <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          99.99% SLA
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 relative">
        {NODES.map((node, idx) => {
          const Icon = node.icon;
          const isActive = activeNode === node.id;
          return (
            <motion.div
              key={node.id}
              onMouseEnter={() => setActiveNode(node.id)}
              whileHover={{ y: -2 }}
              className={`relative rounded-xl border p-3.5 transition cursor-pointer ${
                isActive
                  ? `${node.border} bg-white/[0.06]`
                  : 'border-white/10 bg-black/30 hover:bg-white/[0.04]'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <Icon className={`w-4 h-4 ${node.color}`} />
                <span className="text-[10px] font-mono text-slate-500">0{idx + 1}</span>
              </div>
              <div className="text-xs font-bold text-slate-100">{node.label}</div>
              <div className={`text-[11px] font-mono mt-0.5 ${node.color}`}>{node.metric}</div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
