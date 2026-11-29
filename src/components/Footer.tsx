"use client";

import React from "react";
import { ArrowUp, Command } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface FooterProps {
  onOpenPalette: () => void;
}

export function Footer({ onOpenPalette }: FooterProps) {
  const { data } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-cyan-500/15 bg-[#05070d]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-xs text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>{data.footer.status}</span>
          </div>
          <p className="text-xs text-slate-400">{data.footer.builtWith}</p>
          <p className="text-xs text-slate-500">{data.footer.copyright}</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/25 bg-[#0b1120] px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-cyan-400/60 hover:text-cyan-200"
          >
            <Command className="h-3.5 w-3.5 text-cyan-400" />
            <span>Ctrl+K</span>
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0b1120] px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-cyan-400/60 hover:text-cyan-200"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>{data.footer.backToTop}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
