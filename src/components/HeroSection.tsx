"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Command, Sparkles, Terminal } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CyberTerminal } from "./CyberTerminal";

interface HeroSectionProps {
  onNavigate: (id: string) => void;
  onSelectProject: (id: string) => void;
  onOpenPalette: () => void;
  onTriggerMatrix: () => void;
}

export function HeroSection({
  onNavigate,
  onSelectProject,
  onOpenPalette,
  onTriggerMatrix,
}: HeroSectionProps) {
  const { data } = useLanguage();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % data.hero.roles.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, [data.hero.roles.length]);

  const currentRole = data.hero.roles[roleIndex % data.hero.roles.length];

  return (
    <section
      id="hero"
      className="relative mx-auto max-w-7xl px-4 pt-12 pb-20 sm:px-6 lg:px-8 lg:pt-20 lg:pb-28"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Availability Telemetry Badge */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs text-emerald-300 shadow-neon-emerald">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{data.hero.statusLabel}</span>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-sm sm:text-base text-cyan-400">
              &gt; {data.hero.greeting}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
              {data.hero.headlinePrefix}
              <span className="bg-gradient-to-r from-cyan-300 via-emerald-300 to-violet-400 bg-clip-text text-transparent">
                {data.hero.headlineHighlight}
              </span>
            </h1>

            {/* Dynamic Role Line */}
            <div className="flex items-center gap-2 pt-1 font-mono text-sm sm:text-base text-slate-300">
              <Terminal className="h-4 w-4 shrink-0 text-violet-400" />
              <motion.span
                key={currentRole}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35 }}
                className="text-cyan-200"
              >
                {currentRole}
              </motion.span>
              <span className="inline-block h-4 w-2 animate-pulse bg-cyan-400/80" />
            </div>
          </div>

          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300/90">
            {data.hero.bio}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-neon-cyan transition-all hover:brightness-110 active:scale-[0.98]"
            >
              <Sparkles className="h-4 w-4" />
              <span>{data.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate("contact")}
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/35 bg-[#0b1120]/80 px-5 py-3 text-sm font-semibold text-cyan-200 transition-all hover:border-cyan-400 hover:bg-cyan-500/10"
            >
              {data.hero.secondaryCta}
            </button>

            <button
              type="button"
              onClick={onOpenPalette}
              className="inline-flex items-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-3 text-sm font-medium text-violet-200 transition-all hover:border-violet-400/60 hover:bg-violet-500/20"
            >
              <Command className="h-4 w-4 text-violet-300" />
              <span>{data.hero.paletteCta}</span>
            </button>
          </div>

          {/* 4-Item Telemetry KPI Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
            {data.hero.kpis.map((kpi) => {
              const accentClass =
                kpi.accent === "emerald"
                  ? "text-emerald-300 border-emerald-500/20"
                  : kpi.accent === "violet"
                    ? "text-violet-300 border-violet-500/20"
                    : "text-cyan-300 border-cyan-500/20";

              return (
                <div
                  key={kpi.label}
                  className={`rounded-xl border bg-[#0b1120]/70 px-3.5 py-3 backdrop-blur-sm ${accentClass}`}
                >
                  <div className="font-display text-xl sm:text-2xl font-bold">{kpi.value}</div>
                  <div className="mt-0.5 font-mono text-[11px] text-slate-400">{kpi.label}</div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Right Column: Interactive Cyber Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <CyberTerminal
            onNavigate={onNavigate}
            onSelectProject={onSelectProject}
            onTriggerMatrix={onTriggerMatrix}
          />
        </motion.div>
      </div>
    </section>
  );
}
