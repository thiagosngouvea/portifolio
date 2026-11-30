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
      className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-amber-400/20 bg-[#0b0914] select-none`}
    >
      {/* Subtle Billie Jean Stage Grid Backdrop */}
      <div className="stage-grid-bg absolute inset-0 opacity-55" />

      {type === "realtime" && (
        <div className="relative flex h-full flex-col justify-between p-4">
          <div className="flex items-center justify-between font-mono text-[10px] text-amber-300">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
              BAILEYS + FCM :: WHATSAPP
            </span>
            <span className="text-rose-300">LIVE EVENTS</span>
          </div>
          <svg viewBox="0 0 320 90" className="w-full h-24 overflow-visible">
            <defs>
              <linearGradient id="rtGrad" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#f5c542" />
                <stop offset="50%" stopColor="#fffbeb" />
                <stop offset="100%" stopColor="#e11d48" />
              </linearGradient>
            </defs>
            <path
              d="M0 68 L28 62 L52 70 L78 36 L104 44 L132 18 L158 52 L188 26 L215 39 L244 14 L274 42 L320 22"
              fill="none"
              stroke="url(#rtGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="132" cy="18" r="4" fill="#fffbeb" />
            <circle cx="244" cy="14" r="4" fill="#f5c542" />
          </svg>
          <div className="grid grid-cols-3 gap-2 font-mono text-[10px] text-slate-300">
            <div className="rounded bg-amber-400/10 px-2 py-1 text-amber-200">Next.js + Ionic</div>
            <div className="rounded bg-yellow-200/10 px-2 py-1 text-yellow-100">Baileys API</div>
            <div className="rounded bg-rose-500/15 px-2 py-1 text-rose-200">FCM Push</div>
          </div>
        </div>
      )}

      {type === "commerce" && (
        <div className="relative flex h-full flex-col justify-between p-4 font-mono">
          <div className="flex items-center justify-between text-[10px] text-amber-300">
            <span>GOOGLE MAPS + TYPEORM</span>
            <span>WEB &amp; MOBILE</span>
          </div>
          <div className="grid grid-cols-3 gap-2 items-center my-auto">
            <div className="rounded-lg border border-amber-400/35 bg-amber-400/10 p-2 text-center">
              <div className="text-[10px] text-amber-300">CLIENT</div>
              <div className="text-xs font-bold text-white mt-0.5">React Native</div>
            </div>
            <div className="rounded-lg border border-yellow-200/35 bg-yellow-200/10 p-2 text-center">
              <div className="text-[10px] text-yellow-200">GEO</div>
              <div className="text-xs font-bold text-white mt-0.5">Maps API</div>
            </div>
            <div className="rounded-lg border border-rose-500/35 bg-rose-500/10 p-2 text-center">
              <div className="text-[10px] text-rose-300">BACKEND</div>
              <div className="text-xs font-bold text-white mt-0.5">TypeORM</div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span>ZUSTAND + TYPESCRIPT</span>
            <span className="text-amber-300">DOCKER CI/CD</span>
          </div>
        </div>
      )}

      {type === "mesh" && (
        <div className="relative flex h-full flex-col justify-between p-4 font-mono">
          <div className="flex items-center justify-between text-[10px] text-amber-300">
            <span>SENDAPI :: MCP ROUTES</span>
            <span>AI AGENTS</span>
          </div>
          <svg viewBox="0 0 300 90" className="w-full h-24">
            <line x1="40" y1="45" x2="150" y2="20" stroke="#f5c542" strokeOpacity="0.5" strokeWidth="1.5" />
            <line x1="40" y1="45" x2="150" y2="70" stroke="#e11d48" strokeOpacity="0.5" strokeWidth="1.5" />
            <line x1="150" y1="20" x2="260" y2="45" stroke="#fffbeb" strokeOpacity="0.5" strokeWidth="1.5" />
            <line x1="150" y1="70" x2="260" y2="45" stroke="#f5c542" strokeOpacity="0.5" strokeWidth="1.5" />
            <circle cx="40" cy="45" r="10" fill="#120f1c" stroke="#f5c542" strokeWidth="2" />
            <circle cx="150" cy="20" r="10" fill="#120f1c" stroke="#fffbeb" strokeWidth="2" />
            <circle cx="150" cy="70" r="10" fill="#120f1c" stroke="#e11d48" strokeWidth="2" />
            <circle cx="260" cy="45" r="10" fill="#120f1c" stroke="#f5c542" strokeWidth="2" />
          </svg>
          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span>MODEL CONTEXT PROTOCOL</span>
            <span className="text-amber-300">NODE.JS + TS</span>
          </div>
        </div>
      )}

      {type === "ai" && (
        <div className="relative flex h-full flex-col justify-between p-4 font-mono">
          <div className="flex items-center justify-between text-[10px] text-rose-300">
            <span>WEBMCP :: IN-PLATFORM CHAT</span>
            <span>SENDFLOW UI</span>
          </div>
          <div className="flex items-center justify-between gap-2 my-auto">
            <div className="rounded border border-amber-400/40 bg-amber-400/10 px-2.5 py-1.5 text-[10px] text-amber-200">
              React Chat
            </div>
            <div className="h-0.5 flex-1 bg-gradient-to-r from-amber-400 to-rose-400" />
            <div className="rounded border border-rose-400/40 bg-rose-500/15 px-2.5 py-1.5 text-[10px] text-rose-200">
              WebMCP
            </div>
            <div className="h-0.5 flex-1 bg-gradient-to-r from-rose-400 to-yellow-200" />
            <div className="rounded border border-yellow-200/40 bg-yellow-200/10 px-2.5 py-1.5 text-[10px] text-yellow-100">
              AI Tools
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span>NEXT.JS + TAILWIND</span>
            <span className="text-amber-300">INTERACTIVE</span>
          </div>
        </div>
      )}

      {type === "devops" && (
        <div className="relative flex h-full flex-col justify-between p-4 font-mono">
          <div className="flex items-center justify-between text-[10px] text-amber-300">
            <span>FIRESTORE -&gt; PG + BIGQUERY</span>
            <span className="text-yellow-100">MIGRATED</span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto">
            <div className="rounded-lg border border-rose-500/35 bg-rose-500/10 p-2 text-center">
              <div className="text-[9px] text-rose-300">SOURCE</div>
              <div className="text-[11px] font-bold text-white mt-0.5">Firestore</div>
            </div>
            <div className="rounded-lg border border-amber-400/35 bg-amber-400/10 p-2 text-center">
              <div className="text-[9px] text-amber-300">RELATIONAL</div>
              <div className="text-[11px] font-bold text-white mt-0.5">PostgreSQL</div>
            </div>
            <div className="rounded-lg border border-yellow-200/35 bg-yellow-200/10 p-2 text-center">
              <div className="text-[9px] text-yellow-200">ANALYTICS</div>
              <div className="text-[11px] font-bold text-white mt-0.5">BigQuery</div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span>DOCKER + VERCEL + FIREBASE</span>
            <span className="text-amber-300">COST &amp; SPEED</span>
          </div>
        </div>
      )}

      {type === "fintech" && (
        <div className="relative flex h-full flex-col justify-between p-4 font-mono">
          <div className="flex items-center justify-between text-[10px] text-amber-300">
            <span>ESTECH :: RECHARTS + EXPO</span>
            <span>IOS &amp; ANDROID</span>
          </div>
          <div className="space-y-1.5 my-auto text-[10px]">
            <div className="flex justify-between rounded bg-black/60 px-2.5 py-1 border border-amber-400/25">
              <span className="text-amber-300">WEB :: ANT DESIGN</span>
              <span className="text-yellow-100">Chart.js / Recharts</span>
            </div>
            <div className="flex justify-between rounded bg-black/60 px-2.5 py-1 border border-rose-500/25">
              <span className="text-rose-300">MOBILE :: EXPO + ZUSTAND</span>
              <span className="text-slate-200">App Store &amp; Play</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span>REACT QUERY + FIREBASE</span>
            <span className="text-amber-300">CI/CD</span>
          </div>
        </div>
      )}
    </div>
  );
}
