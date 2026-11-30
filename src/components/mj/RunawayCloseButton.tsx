"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useMJStore } from "@/store/useMJStore";

interface RunawayCloseButtonProps {
  onClose: () => void;
  ariaLabel: string;
  maxDodges?: number;
  className?: string;
}

export function RunawayCloseButton({
  onClose,
  ariaLabel,
  maxDodges = 3,
  className = "absolute top-4 right-4",
}: RunawayCloseButtonProps) {
  const { data } = useLanguage();
  const triggerDodge = useMJStore((s) => s.triggerDodge);
  const resetDodge = useMJStore((s) => s.resetDodge);

  const btnRef = useRef<HTMLButtonElement | null>(null);
  const [dodges, setDodges] = useState(0);
  const [taunt, setTaunt] = useState<string | null>(null);

  useEffect(() => {
    const el = btnRef.current;
    return () => {
      if (el) gsap.killTweensOf(el);
    };
  }, []);

  const handleMouseEnter = () => {
    if (dodges >= maxDodges) return;

    const nextDodge = dodges + 1;
    setDodges(nextDodge);

    const taunts = data.mj.dodgeTaunts;
    const msg = taunts[(nextDodge - 1) % taunts.length];
    setTaunt(msg);
    triggerDodge(msg);

    if (btnRef.current) {
      // Dodge safely left/down inside modal header bounds
      const offsetX = -(48 + Math.random() * 110);
      const offsetY = (Math.random() > 0.5 ? 1 : -1) * (10 + Math.random() * 26);

      gsap.to(btnRef.current, {
        x: offsetX,
        y: offsetY,
        rotation: (Math.random() - 0.5) * 18,
        duration: 0.42,
        ease: "elastic.out(1, 0.45)",
      });
    }

    if (nextDodge >= maxDodges && btnRef.current) {
      window.setTimeout(() => {
        if (!btnRef.current) return;
        gsap.to(btnRef.current, {
          x: 0,
          y: 0,
          rotation: 0,
          duration: 0.4,
          ease: "power2.out",
        });
        setTaunt(data.mj.dodgeSurrender);
      }, 650);
    }
  };

  const handleClick = () => {
    resetDodge();
    onClose();
  };

  const surrendered = dodges >= maxDodges;

  return (
    <div className={`${className} z-20 flex items-center gap-2`}>
      {taunt && (
        <span className="pointer-events-none whitespace-nowrap rounded-lg border border-amber-400/40 bg-[#120f1c]/95 px-2.5 py-1 font-mono text-[10px] text-amber-200 shadow-stage-gold">
          {taunt}
        </span>
      )}
      <button
        ref={btnRef}
        type="button"
        onMouseEnter={handleMouseEnter}
        onClick={handleClick}
        aria-label={ariaLabel}
        className={`rounded-lg border p-2 transition-colors ${
          surrendered
            ? "border-amber-400/70 bg-amber-400/20 text-amber-200 shadow-stage-gold"
            : "border-amber-400/25 bg-[#120f1c]/95 text-slate-200 hover:border-rose-400/60 hover:text-rose-200"
        }`}
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
