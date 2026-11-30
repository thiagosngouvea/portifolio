"use client";

import React, { useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import gsap from "gsap";
import { ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CHOREOS, useMJStore } from "@/store/useMJStore";
import { MJCharacter } from "./MJCharacter";

interface MJStageOverlayProps {
  onOpenSecrets: () => void;
}

export function MJStageOverlay({ onOpenSecrets }: MJStageOverlayProps) {
  const { lang, data } = useLanguage();
  const mode = useMJStore((s) => s.mode);
  const unlockedChoreos = useMJStore((s) => s.unlockedChoreos);
  const callout = useMJStore((s) => s.callout);
  const stageMinimized = useMJStore((s) => s.stageMinimized);
  const beatPulseCount = useMJStore((s) => s.beatPulseCount);
  const toggleStageMinimized = useMJStore((s) => s.toggleStageMinimized);
  const playChoreo = useMJStore((s) => s.playChoreo);

  const dockRef = useRef<HTMLDivElement | null>(null);
  const bubbleRef = useRef<HTMLDivElement | null>(null);

  // Beat pulse animation on click streaks & choreo activations
  useEffect(() => {
    if (!dockRef.current || beatPulseCount === 0) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        dockRef.current,
        { scale: 1.035 },
        { scale: 1, duration: 0.35, ease: "elastic.out(1, 0.5)" }
      );
    }, dockRef);
    return () => ctx.revert();
  }, [beatPulseCount]);

  // Animate callout speech bubble when text updates
  useEffect(() => {
    if (!bubbleRef.current || !callout) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bubbleRef.current,
        { opacity: 0, y: 8, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 0.25, ease: "back.out(1.7)" }
      );
    }, bubbleRef);
    return () => ctx.revert();
  }, [callout]);

  const modeLabel = data.mj.modeLabels[mode];
  const impatientText =
    mode === "impatient"
      ? data.mj.impatientLines[beatPulseCount % data.mj.impatientLines.length]
      : null;
  const activeBubbleText = impatientText ?? (callout ? callout.text : null);

  if (stageMinimized) {
    return (
      <div
        data-no-mj-click="true"
        className="fixed bottom-4 right-4 z-30 flex items-center gap-2"
      >
        <button
          type="button"
          onClick={toggleStageMinimized}
          className="inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-[#120f1c]/95 px-4 py-2 font-mono text-xs text-amber-200 shadow-stage-gold backdrop-blur-md transition-all hover:border-amber-300"
        >
          <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
          <span>MJ Stage • {modeLabel}</span>
          <ChevronUp className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div
      ref={dockRef}
      data-no-mj-click="true"
      className="fixed bottom-4 right-4 z-30 w-60 sm:w-64"
    >
      {/* Speech Bubble Callout */}
      {activeBubbleText && (
        <div
          ref={bubbleRef}
          className="mb-2 rounded-xl border border-amber-400/45 bg-[#120f1c]/95 px-3 py-1.5 text-center font-mono text-[11px] font-semibold text-amber-200 shadow-stage-gold backdrop-blur-md"
        >
          {activeBubbleText}
        </div>
      )}

      <div className="stage-panel stage-corners overflow-hidden border-amber-400/35 bg-[#0c0a14]/90 shadow-stage-gold">
        {/* Top Stage HUD */}
        <div className="flex items-center justify-between border-b border-amber-400/20 bg-[#07060b]/90 px-3 py-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                mode === "thriller"
                  ? "bg-rose-500 animate-ping"
                  : mode === "idle"
                    ? "bg-amber-400"
                    : "bg-amber-300 animate-pulse"
              }`}
            />
            <span className="truncate font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-200">
              {modeLabel}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onOpenSecrets}
              title={data.mj.secrets.title}
              className="inline-flex items-center gap-1 rounded-md border border-amber-400/30 bg-amber-400/10 px-1.5 py-0.5 font-mono text-[10px] text-amber-200 hover:bg-amber-400/20"
            >
              <Sparkles className="h-3 w-3" />
              <span>
                {unlockedChoreos.length}/{CHOREOS.length}
              </span>
            </button>
            <button
              type="button"
              onClick={toggleStageMinimized}
              aria-label="Minimize 3D MJ Stage"
              className="rounded-md p-1 text-slate-400 hover:bg-white/5 hover:text-amber-200"
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* React Three Fiber 3D Canvas */}
        <div className="relative h-48 w-full bg-[radial-gradient(circle_at_50%_20%,rgba(245,197,66,0.14),rgba(7,6,11,0.95)_75%)]">
          <Canvas
            camera={{ position: [0, 1.25, 3.85], fov: 38 }}
            dpr={[1, 1.75]}
            gl={{ antialias: true, alpha: true }}
          >
            <MJCharacter />
          </Canvas>
        </div>

        {/* Bottom Choreo Strip */}
        <div className="border-t border-amber-400/15 bg-[#07060b]/90 px-2.5 py-2">
          {unlockedChoreos.length > 0 ? (
            <div className="flex flex-wrap gap-1">
              {CHOREOS.filter((c) => unlockedChoreos.includes(c.id)).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => playChoreo(c.id)}
                  className="rounded border border-amber-400/30 bg-amber-400/10 px-1.5 py-0.5 font-mono text-[10px] text-amber-200 transition-colors hover:bg-amber-400/25"
                >
                  {c.code}
                </button>
              ))}
            </div>
          ) : (
            <div className="truncate font-mono text-[10px] text-slate-400">
              {lang === "pt"
                ? 'Dica: digite "heehee" ou "smooth"'
                : 'Tip: type "heehee" or "smooth"'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
