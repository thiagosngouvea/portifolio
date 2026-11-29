"use client";

import React, { useEffect, useState } from "react";
import { Command, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface NavbarProps {
  onOpenPalette: () => void;
}

export function Navbar({ onOpenPalette }: NavbarProps) {
  const { lang, setLang, data } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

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
    <header className="sticky top-0 z-40 border-b border-cyan-500/15 bg-[#05070d]/80 backdrop-blur-xl">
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
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          <span className="text-cyan-400 transition-colors group-hover:text-cyan-300">&lt;</span>
          <span className="group-hover:text-white transition-colors">{data.profile.handle}</span>
          <span className="text-cyan-400 transition-colors group-hover:text-cyan-300">/&gt;</span>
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
                    ? "text-cyan-300 bg-cyan-500/10"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label={data.nav.langToggleLabel}
            className="flex items-center rounded-lg border border-cyan-500/20 bg-[#0b1120]/90 p-0.5 font-mono text-xs"
          >
            <button
              type="button"
              onClick={() => setLang("pt")}
              className={`rounded-md px-2 py-1 transition-all ${
                lang === "pt"
                  ? "bg-cyan-500/20 text-cyan-300 shadow-sm"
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
                  ? "bg-cyan-500/20 text-cyan-300 shadow-sm"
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
            className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-cyan-500/25 bg-[#0b1120]/90 px-3 py-1.5 text-xs font-medium text-slate-300 transition-all hover:border-cyan-400/60 hover:text-cyan-200 hover:shadow-neon-cyan"
          >
            <Command className="h-3.5 w-3.5 text-cyan-400" />
            <span>{data.nav.commandHint}</span>
            <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
              Ctrl+K
            </kbd>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-cyan-500/25 bg-[#0b1120] p-2 text-slate-200 hover:border-cyan-400/50"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-cyan-500/15 bg-[#05070d]/95 px-4 py-4 space-y-2">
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
                  ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"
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
            className="mt-2 flex w-full items-center justify-between rounded-lg border border-cyan-500/25 bg-[#0b1120] px-3 py-2.5 text-sm text-cyan-300"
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
