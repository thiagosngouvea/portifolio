"use client";

import React from "react";
import { ArrowUp, Command, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface FooterProps {
  onOpenPalette: () => void;
  onOpenSecrets: () => void;
}

export function Footer({ onOpenPalette, onOpenSecrets }: FooterProps) {
  const { data } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-amber-400/20 bg-[#07060b]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-xs text-amber-300">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span>{data.footer.status}</span>
          </div>
          <p className="text-xs text-slate-400">{data.footer.builtWith}</p>
          <p className="text-xs text-slate-500">{data.footer.copyright}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenSecrets}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/25 bg-[#120f1c] px-3 py-1.5 font-mono text-xs text-amber-200 transition-colors hover:border-amber-300/60"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span>{data.mj.secrets.title}</span>
          </button>

          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/25 bg-[#120f1c] px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-amber-400/60 hover:text-amber-200"
          >
            <Command className="h-3.5 w-3.5 text-amber-400" />
            <span>Ctrl+K</span>
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#120f1c] px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-amber-400/60 hover:text-amber-200"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>{data.footer.backToTop}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
