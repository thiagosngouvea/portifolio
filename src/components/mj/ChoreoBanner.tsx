"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useMJStore } from "@/store/useMJStore";

export function ChoreoBanner() {
  const { lang } = useLanguage();
  const choreoBanner = useMJStore((s) => s.choreoBanner);
  const clearChoreoBanner = useMJStore((s) => s.clearChoreoBanner);
  const bannerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!choreoBanner || !bannerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          clearChoreoBanner();
        },
      });

      tl.fromTo(
        bannerRef.current,
        { y: -42, opacity: 0, scale: 0.94 },
        { y: 0, opacity: 1, scale: 1, duration: 0.42, ease: "back.out(1.6)" }
      )
        .to(bannerRef.current, { duration: 2.9 })
        .to(bannerRef.current, {
          y: -28,
          opacity: 0,
          duration: 0.35,
          ease: "power2.in",
        });
    }, bannerRef);

    return () => ctx.revert();
  }, [choreoBanner, clearChoreoBanner]);

  if (!choreoBanner) return null;

  return (
    <div className="pointer-events-none fixed top-20 inset-x-0 z-50 flex justify-center px-4">
      <div
        ref={bannerRef}
        role="status"
        className="flex items-center gap-3 rounded-2xl border border-amber-400/60 bg-[#120f1c]/95 px-5 py-3 shadow-stage-gold backdrop-blur-xl"
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-400/15 text-amber-300">
          <Sparkles className="h-4 w-4" />
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-amber-400">
            {lang === "pt" ? "COREOGRAFIA DESBLOQUEADA" : "CHOREOGRAPHY UNLOCKED"} •{" "}
            {choreoBanner.callout}
          </div>
          <div className="font-display text-sm sm:text-base font-bold text-white">
            {lang === "pt" ? choreoBanner.titlePt : choreoBanner.titleEn}
          </div>
        </div>
      </div>
    </div>
  );
}
