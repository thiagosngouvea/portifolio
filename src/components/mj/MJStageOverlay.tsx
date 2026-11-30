"use client";

import React, { useEffect, useRef, useState } from "react";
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
  const { data } = useLanguage();
  const mode = useMJStore((s) => s.mode);
  const stageX = useMJStore((s) => s.stageX);
  const hoveredPart = useMJStore((s) => s.hoveredPart);
  const unlockedChoreos = useMJStore((s) => s.unlockedChoreos);
  const callout = useMJStore((s) => s.callout);
  const stageMinimized = useMJStore((s) => s.stageMinimized);
  const beatPulseCount = useMJStore((s) => s.beatPulseCount);
  const toggleStageMinimized = useMJStore((s) => s.toggleStageMinimized);
  const triggerQuickDance = useMJStore((s) => s.triggerQuickDance);
  const playChoreo = useMJStore((s) => s.playChoreo);

  const [eventSource, setEventSource] = useState<HTMLElement | null>(null);
  const pillRef = useRef<HTMLDivElement | null>(null);
  const bubbleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setEventSource(document.body);
  }, []);

  // Show pointer cursor when hovering directly over MJ's hat, glove, or body
  useEffect(() => {
    document.body.style.cursor = hoveredPart !== "none" ? "pointer" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hoveredPart]);

  // Beat pulse animation on control pill
  useEffect(() => {
    if (!pillRef.current || beatPulseCount === 0) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        pillRef.current,
        { scale: 1.04 },
        { scale: 1, duration: 0.35, ease: "elastic.out(1, 0.5)" }
      );
    }, pillRef);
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
  const hoverText =
    hoveredPart === "hat"
      ? data.mj.hoverHints.hat
      : hoveredPart === "glove"
        ? data.mj.hoverHints.glove
        : hoveredPart === "body"
          ? data.mj.hoverHints.body
          : null;

  const impatientText =
    mode === "impatient"
      ? data.mj.impatientLines[beatPulseCount % data.mj.impatientLines.length]
      : null;

  const activeBubbleText = hoverText ?? impatientText ?? (callout ? callout.text : null);
  const bubbleLeftPercent = Math.max(16, Math.min(84, 50 + stageX * 36));
  const stageZClass = mode === "pullUp" || mode === "dodge" ? "z-[60]" : "z-30";

  return (
    <>
      {/* Full-Width Non-Blocking 3D Interactive Stage */}
      {!stageMinimized && (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-x-0 bottom-0 ${stageZClass} h-[270px] sm:h-[330px]`}
        >
          {/* Dynamic Speech Bubble anchored over MJ's horizontal stage position */}
          {activeBubbleText && (
            <div
              ref={bubbleRef}
              style={{ left: `${bubbleLeftPercent}%` }}
              className="pointer-events-none absolute bottom-[225px] sm:bottom-[265px] -translate-x-1/2 whitespace-nowrap rounded-xl border border-amber-400/50 bg-[#120f1c]/95 px-3 py-1.5 font-mono text-[11px] font-semibold text-amber-200 shadow-stage-gold backdrop-blur-md transition-[left] duration-150"
            >
              {activeBubbleText}
            </div>
          )}

          <Canvas
            eventSource={eventSource ?? undefined}
            eventPrefix="client"
            shadows
            camera={{ position: [0, 1.38, 6.2], fov: 32 }}
            dpr={[1, 1.75]}
            gl={{ antialias: true, alpha: true }}
            style={{ pointerEvents: "none" }}
          >
            <MJCharacter />
          </Canvas>
        </div>
      )}

      {/* Compact Floating Stage Control Pill */}
      <div
        ref={pillRef}
        data-no-mj-click="true"
        className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2"
      >
        {/* Unlocked Choreo Quick-Replay Chips */}
        {!stageMinimized && unlockedChoreos.length > 0 && (
          <div className="flex flex-wrap justify-end gap-1">
            {CHOREOS.filter((c) => unlockedChoreos.includes(c.id)).map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => playChoreo(c.id)}
                className="rounded-lg border border-amber-400/35 bg-[#120f1c]/90 px-2 py-1 font-mono text-[10px] text-amber-200 shadow-sm backdrop-blur-md transition-colors hover:border-amber-300 hover:bg-amber-400/20"
              >
                {c.code}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center gap-1.5 rounded-full border border-amber-400/45 bg-[#120f1c]/95 px-3 py-1.5 shadow-stage-gold backdrop-blur-xl">
          <span
            className={`h-2 w-2 rounded-full ${
              mode === "thriller"
                ? "bg-rose-500 animate-ping"
                : mode === "idle"
                  ? "bg-amber-400"
                  : "bg-amber-300 animate-pulse"
            }`}
          />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-200">
            {modeLabel}
          </span>

          <span className="h-3.5 w-px bg-amber-400/25 mx-0.5" />

          <button
            type="button"
            onClick={triggerQuickDance}
            className="rounded-full bg-gradient-to-r from-amber-400 to-rose-400 px-2.5 py-0.5 font-mono text-[10px] font-bold text-slate-950 transition-transform hover:scale-105"
          >
            {data.mj.quickDanceLabel}
          </button>

          <button
            type="button"
            onClick={onOpenSecrets}
            title={data.mj.secrets.title}
            className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] text-amber-200 hover:bg-amber-400/20"
          >
            <Sparkles className="h-3 w-3" />
            <span>
              {unlockedChoreos.length}/{CHOREOS.length}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleStageMinimized}
            aria-label={stageMinimized ? "Expand 3D MJ Stage" : "Minimize 3D MJ Stage"}
            className="rounded-full p-1 text-slate-300 hover:bg-white/10 hover:text-amber-200"
          >
            {stageMinimized ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>
    </>
  );
}
