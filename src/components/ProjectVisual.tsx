"use client";

import React from "react";
import { ProjectVisualType } from "@/data/portfolio";

interface ProjectVisualProps {
  type: ProjectVisualType;
  compact?: boolean;
}

export function ProjectVisual({ type, compact = false }: ProjectVisualProps) {
  const heightClass = compact ? "h-40" : "h-56 sm:h-64";

  return (
    <div
      className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-cyan-500/20 bg-[#060b16] select-none`}
    >
      {/* Subtle Grid Backdrop */}
      <div className="cyber-grid-bg absolute inset-0 opacity-50" />

      {type === "realtime" && (
        <div className="relative flex h-full flex-col justify-between p-4">
          <div className="flex items-center justify-between font-mono text-[10px] text-cyan-300">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              BAILEYS + FCM :: WHATSAPP
            </span>
            <span className="text-emerald-300">LIVE EVENTS</span>
          </div>
          <svg viewBox="0 0 320 90" className="w-full h-24 overflow-visible">
            <defs>
              <linearGradient id="rtGrad" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#00f0ff" />
                <stop offset="50%" stopColor="#10ff88" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
            <path
              d="M0 68 L28 62 L52 70 L78 36 L104 44 L132 18 L158 52 L188 26 L215 39 L244 14 L274 42 L320 22"
              fill="none"
              stroke="url(#rtGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="132" cy="18" r="4" fill="#10ff88" />
            <circle cx="244" cy="14" r="4" fill="#00f0ff" />
          </svg>
          <div className="grid grid-cols-3 gap-2 font-mono text-[10px] text-slate-400">
            <div className="rounded bg-cyan-500/10 px-2 py-1 text-cyan-200">Next.js + Ionic</div>
            <div className="rounded bg-emerald-500/10 px-2 py-1 text-emerald-200">Baileys API</div>
            <div className="rounded bg-violet-500/10 px-2 py-1 text-violet-200">FCM Push</div>
          </div>
        </div>
      )}

      {type === "commerce" && (
        <div className="relative flex h-full flex-col justify-between p-4 font-mono">
          <div className="flex items-center justify-between text-[10px] text-emerald-300">
            <span>GOOGLE MAPS + TYPEORM</span>
            <span>WEB &amp; MOBILE</span>
          </div>
          <div className="grid grid-cols-3 gap-2 items-center my-auto">
            <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-2 text-center">
              <div className="text-[10px] text-cyan-300">CLIENT</div>
              <div className="text-xs font-bold text-white mt-0.5">React Native</div>
            </div>
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-2 text-center">
              <div className="text-[10px] text-emerald-300">GEO</div>
              <div className="text-xs font-bold text-white mt-0.5">Maps API</div>
            </div>
            <div className="rounded-lg border border-violet-500/30 bg-violet-500/10 p-2 text-center">
              <div className="text-[10px] text-violet-300">BACKEND</div>
              <div className="text-xs font-bold text-white mt-0.5">TypeORM</div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span>ZUSTAND + TYPESCRIPT</span>
            <span className="text-emerald-300">DOCKER CI/CD</span>
          </div>
        </div>
      )}

      {type === "mesh" && (
        <div className="relative flex h-full flex-col justify-between p-4 font-mono">
          <div className="flex items-center justify-between text-[10px] text-cyan-300">
            <span>SENDAPI :: MCP ROUTES</span>
            <span>AI AGENTS</span>
          </div>
          <svg viewBox="0 0 300 90" className="w-full h-24">
            <line x1="40" y1="45" x2="150" y2="20" stroke="#00f0ff" strokeOpacity="0.45" strokeWidth="1.5" />
            <line x1="40" y1="45" x2="150" y2="70" stroke="#a855f7" strokeOpacity="0.45" strokeWidth="1.5" />
            <line x1="150" y1="20" x2="260" y2="45" stroke="#10ff88" strokeOpacity="0.5" strokeWidth="1.5" />
            <line x1="150" y1="70" x2="260" y2="45" stroke="#00f0ff" strokeOpacity="0.45" strokeWidth="1.5" />
            <circle cx="40" cy="45" r="10" fill="#0b1120" stroke="#00f0ff" strokeWidth="2" />
            <circle cx="150" cy="20" r="10" fill="#0b1120" stroke="#10ff88" strokeWidth="2" />
            <circle cx="150" cy="70" r="10" fill="#0b1120" stroke="#a855f7" strokeWidth="2" />
            <circle cx="260" cy="45" r="10" fill="#0b1120" stroke="#00f0ff" strokeWidth="2" />
          </svg>
          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span>MODEL CONTEXT PROTOCOL</span>
            <span className="text-cyan-300">NODE.JS + TS</span>
          </div>
        </div>
      )}

      {type === "ai" && (
        <div className="relative flex h-full flex-col justify-between p-4 font-mono">
          <div className="flex items-center justify-between text-[10px] text-violet-300">
            <span>WEBMCP :: IN-PLATFORM CHAT</span>
            <span>SENDFLOW UI</span>
          </div>
          <div className="flex items-center justify-between gap-2 my-auto">
            <div className="rounded border border-cyan-400/40 bg-cyan-500/10 px-2.5 py-1.5 text-[10px] text-cyan-200">
              React Chat
            </div>
            <div className="h-0.5 flex-1 bg-gradient-to-r from-cyan-400 to-violet-400" />
            <div className="rounded border border-violet-400/40 bg-violet-500/15 px-2.5 py-1.5 text-[10px] text-violet-200">
              WebMCP
            </div>
            <div className="h-0.5 flex-1 bg-gradient-to-r from-violet-400 to-emerald-400" />
            <div className="rounded border border-emerald-400/40 bg-emerald-500/10 px-2.5 py-1.5 text-[10px] text-emerald-200">
              AI Tools
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span>NEXT.JS + TAILWIND</span>
            <span className="text-emerald-300">INTERACTIVE</span>
          </div>
        </div>
      )}

      {type === "devops" && (
        <div className="relative flex h-full flex-col justify-between p-4 font-mono">
          <div className="flex items-center justify-between text-[10px] text-cyan-300">
            <span>FIRESTORE -&gt; PG + BIGQUERY</span>
            <span className="text-emerald-300">MIGRATED</span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto">
            <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-2 text-center">
              <div className="text-[9px] text-amber-300">SOURCE</div>
              <div className="text-[11px] font-bold text-white mt-0.5">Firestore</div>
            </div>
            <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-2 text-center">
              <div className="text-[9px] text-cyan-300">RELATIONAL</div>
              <div className="text-[11px] font-bold text-white mt-0.5">PostgreSQL</div>
            </div>
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-2 text-center">
              <div className="text-[9px] text-emerald-300">ANALYTICS</div>
              <div className="text-[11px] font-bold text-white mt-0.5">BigQuery</div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span>DOCKER + VERCEL + FIREBASE</span>
            <span className="text-emerald-300">COST &amp; SPEED</span>
          </div>
        </div>
      )}

      {type === "fintech" && (
        <div className="relative flex h-full flex-col justify-between p-4 font-mono">
          <div className="flex items-center justify-between text-[10px] text-emerald-300">
            <span>ESTECH :: RECHARTS + EXPO</span>
            <span>IOS &amp; ANDROID</span>
          </div>
          <div className="space-y-1.5 my-auto text-[10px]">
            <div className="flex justify-between rounded bg-slate-900/90 px-2.5 py-1 border border-cyan-500/20">
              <span className="text-cyan-300">WEB :: ANT DESIGN</span>
              <span className="text-emerald-300">Chart.js / Recharts</span>
            </div>
            <div className="flex justify-between rounded bg-slate-900/90 px-2.5 py-1 border border-violet-500/20">
              <span className="text-violet-300">MOBILE :: EXPO + ZUSTAND</span>
              <span className="text-slate-200">App Store &amp; Play</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span>REACT QUERY + FIREBASE</span>
            <span className="text-emerald-300">CI/CD</span>
          </div>
        </div>
      )}
    </div>
  );
}
