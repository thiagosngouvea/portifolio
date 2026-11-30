"use client";

import React, { useEffect, useState } from "react";
import { Command, Menu, Sparkles, Volume2, VolumeX, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CHOREOS, useMJStore } from "@/store/useMJStore";

interface NavbarProps {
  onOpenPalette: () => void;
  onOpenSecrets: () => void;
}

export function Navbar({ onOpenPalette, onOpenSecrets }: NavbarProps) {
  const { lang, setLang, data } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  const unlockedCount = useMJStore((s) => s.unlockedChoreos.length);
  const soundEnabled = useMJStore((s) => s.soundEnabled);
  const toggleSound = useMJStore((s) => s.toggleSound);

  useEffect(() => {
    const ids = data.nav.items.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: 0.05,
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [data.nav.items]);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-amber-400/20 bg-[#07060b]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Handle */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick("hero");
          }}
          className="group flex items-center gap-2.5 font-mono text-sm sm:text-base font-semibold tracking-tight text-slate-100"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-400" />
          </span>
          <span className="text-amber-400 transition-colors group-hover:text-amber-300">&lt;</span>
          <span className="group-hover:text-white transition-colors">{data.profile.handle}</span>
          <span className="text-amber-400 transition-colors group-hover:text-amber-300">/&gt;</span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
          {data.nav.items.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-amber-300 bg-amber-400/10"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-gradient-to-r from-amber-400 via-yellow-200 to-rose-500" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Secret Choreos Button */}
          <button
            type="button"
            onClick={onOpenSecrets}
            title={data.mj.secrets.title}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-400/10 px-2.5 py-1.5 font-mono text-xs text-amber-200 transition-all hover:border-amber-300 hover:bg-amber-400/20"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            <span>
              {unlockedCount}/{CHOREOS.length}
            </span>
          </button>

          {/* Sound FX Toggle */}
          <button
            type="button"
            onClick={toggleSound}
            aria-label={
              soundEnabled ? data.mj.paletteActions.soundOff : data.mj.paletteActions.soundOn
            }
            title={
              soundEnabled ? data.mj.paletteActions.soundOff : data.mj.paletteActions.soundOn
            }
            className={`inline-flex items-center justify-center rounded-lg border p-1.5 transition-all ${
              soundEnabled
                ? "border-amber-400/50 bg-amber-400/15 text-amber-200"
                : "border-slate-700 bg-[#120f1c] text-slate-400 hover:text-amber-200"
            }`}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          {/* Language Switcher */}
          <div
            role="group"
            aria-label={data.nav.langToggleLabel}
            className="flex items-center rounded-lg border border-amber-400/25 bg-[#120f1c]/90 p-0.5 font-mono text-xs"
          >
            <button
              type="button"
              onClick={() => setLang("pt")}
              className={`rounded-md px-2 py-1 transition-all ${
                lang === "pt"
                  ? "bg-amber-400/20 text-amber-200 shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-md px-2 py-1 transition-all ${
                lang === "en"
                  ? "bg-amber-400/20 text-amber-200 shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              EN
            </button>
          </div>

          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-amber-400/25 bg-[#120f1c]/90 px-3 py-1.5 text-xs font-medium text-slate-300 transition-all hover:border-amber-400/60 hover:text-amber-200 hover:shadow-stage-gold"
          >
            <Command className="h-3.5 w-3.5 text-amber-400" />
            <span>{data.nav.commandHint}</span>
            <kbd className="rounded border border-slate-700 bg-black/50 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
              Ctrl+K
            </kbd>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-amber-400/25 bg-[#120f1c] p-2 text-slate-200 hover:border-amber-400/50"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-amber-400/20 bg-[#07060b]/95 px-4 py-4 space-y-2">
          {data.nav.items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                activeSection === item.id
                  ? "bg-amber-400/15 text-amber-200 border border-amber-400/30"
                  : "text-slate-300 hover:bg-white/5"
              }`}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenPalette();
            }}
            className="mt-2 flex w-full items-center justify-between rounded-lg border border-amber-400/25 bg-[#120f1c] px-3 py-2.5 text-sm text-amber-200"
          >
            <span className="flex items-center gap-2">
              <Command className="h-4 w-4" />
              {data.nav.commandHint}
            </span>
            <span className="font-mono text-xs text-slate-400">Ctrl+K</span>
          </button>
        </div>
      )}
    </header>
  );
}
