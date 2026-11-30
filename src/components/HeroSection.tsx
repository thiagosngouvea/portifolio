"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";
import { ArrowRight, Command, Sparkles, Terminal } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useMJStore } from "@/store/useMJStore";
import { CyberTerminal } from "./CyberTerminal";

interface HeroSectionProps {
  onNavigate: (id: string) => void;
  onSelectProject: (id: string) => void;
  onOpenPalette: () => void;
  onOpenSecrets: () => void;
}

export function HeroSection({
  onNavigate,
  onSelectProject,
  onOpenPalette,
  onOpenSecrets,
}: HeroSectionProps) {
  const { data } = useLanguage();
  const [roleIndex, setRoleIndex] = useState(0);
  const beatPulseCount = useMJStore((s) => s.beatPulseCount);

  const heroLeftRef = useRef<HTMLDivElement | null>(null);
  const kpiWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % data.hero.roles.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, [data.hero.roles.length]);

  // GSAP staggered stage entrance
  useEffect(() => {
    if (!heroLeftRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-stagger",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
        }
      );
    }, heroLeftRef);
    return () => ctx.revert();
  }, []);

  // GSAP beat pulse on KPI cards when rapid clicks / choreos trigger
  useEffect(() => {
    if (!kpiWrapRef.current || beatPulseCount === 0) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".kpi-beat",
        { scale: 1.03 },
        { scale: 1, duration: 0.35, stagger: 0.04, ease: "elastic.out(1, 0.5)" }
      );
    }, kpiWrapRef);
    return () => ctx.revert();
  }, [beatPulseCount]);

  const currentRole = data.hero.roles[roleIndex % data.hero.roles.length];

  return (
    <section
      id="hero"
      className="relative mx-auto max-w-7xl px-4 pt-12 pb-20 sm:px-6 lg:px-8 lg:pt-20 lg:pb-28"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column */}
        <div ref={heroLeftRef} className="lg:col-span-7 space-y-6">
          {/* Stage Availability Badge */}
          <div className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-3.5 py-1.5 font-mono text-xs text-amber-200 shadow-stage-gold">
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
            <span>{data.hero.statusLabel}</span>
          </div>

          <div className="hero-stagger space-y-3">
            <p className="font-mono text-sm sm:text-base text-amber-300">
              &gt; {data.hero.greeting}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
              {data.hero.headlinePrefix}
              <span className="bg-gradient-to-r from-amber-300 via-yellow-100 to-rose-400 bg-clip-text text-transparent">
                {data.hero.headlineHighlight}
              </span>
            </h1>

            {/* Dynamic Role Line */}
            <div className="flex items-center gap-2 pt-1 font-mono text-sm sm:text-base text-slate-300">
              <Terminal className="h-4 w-4 shrink-0 text-rose-400" />
              <motion.span
                key={currentRole}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35 }}
                className="text-amber-200"
              >
                {currentRole}
              </motion.span>
              <span className="inline-block h-4 w-2 animate-pulse bg-amber-400/80" />
            </div>
          </div>

          <p className="hero-stagger max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300/90">
            {data.hero.bio}
          </p>

          {/* CTA Buttons */}
          <div className="hero-stagger flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-300 to-rose-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-stage-gold transition-all hover:brightness-110 active:scale-[0.98]"
            >
              <Sparkles className="h-4 w-4" />
              <span>{data.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate("contact")}
              className="inline-flex items-center gap-2 rounded-xl border border-amber-400/35 bg-[#120f1c]/85 px-5 py-3 text-sm font-semibold text-amber-200 transition-all hover:border-amber-300 hover:bg-amber-400/10"
            >
              {data.hero.secondaryCta}
            </button>

            <button
              type="button"
              onClick={onOpenPalette}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-200 transition-all hover:border-rose-400/60 hover:bg-rose-500/20"
            >
              <Command className="h-4 w-4 text-rose-300" />
              <span>{data.hero.paletteCta}</span>
            </button>
          </div>

          {/* 4-Item KPI Grid */}
          <div ref={kpiWrapRef} className="hero-stagger grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {data.hero.kpis.map((kpi) => {
              const accentClass =
                kpi.accent === "emerald"
                  ? "text-amber-200 border-amber-400/25"
                  : kpi.accent === "violet"
                    ? "text-rose-300 border-rose-500/25"
                    : "text-yellow-200 border-amber-400/25";

              return (
                <div
                  key={kpi.label}
                  className={`kpi-beat rounded-xl border bg-[#120f1c]/75 px-3.5 py-3 backdrop-blur-sm ${accentClass}`}
                >
                  <div className="font-display text-lg sm:text-xl font-bold">{kpi.value}</div>
                  <div className="mt-0.5 font-mono text-[11px] text-slate-400">{kpi.label}</div>
                </div>
              );
            })}
          </div>

          {/* MJ Interactive Triggers Guide */}
          <div className="hero-stagger rounded-2xl border border-amber-400/20 bg-[#120f1c]/70 p-4 backdrop-blur-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-amber-300">
                {data.mj.heroInteractiveTitle}
              </span>
              <button
                type="button"
                onClick={onOpenSecrets}
                className="font-mono text-[11px] text-rose-300 underline decoration-rose-400/50 underline-offset-2 hover:text-amber-200"
              >
                {data.mj.paletteActions.openSecrets}
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {data.mj.heroTriggers.map((item) => (
                <div
                  key={item.trigger}
                  className="rounded-lg border border-white/5 bg-[#07060b]/70 px-2.5 py-1.5"
                >
                  <div className="font-mono text-[10px] font-semibold text-amber-300">
                    {item.trigger}
                  </div>
                  <div className="text-[11px] text-slate-300 truncate">{item.reaction}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Backstage Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <CyberTerminal
            onNavigate={onNavigate}
            onSelectProject={onSelectProject}
            onOpenSecrets={onOpenSecrets}
          />
        </motion.div>
      </div>
    </section>
  );
}
