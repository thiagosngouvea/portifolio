"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Compass,
  Copy,
  ExternalLink,
  FolderGit2,
  Globe,
  MessageCircle,
  Search,
  Sparkles,
  Volume2,
} from "lucide-react";
import { Project } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { useMJStore } from "@/store/useMJStore";
import { RunawayCloseButton } from "./mj/RunawayCloseButton";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
  onSelectProject: (project: Project) => void;
  onCopyEmail: () => void;
  onOpenSecrets: () => void;
}

interface PaletteItem {
  id: string;
  group: string;
  label: string;
  meta?: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onNavigate,
  onSelectProject,
  onCopyEmail,
  onOpenSecrets,
}: CommandPaletteProps) {
  const { toggleLang, data } = useLanguage();
  const soundEnabled = useMJStore((s) => s.soundEnabled);
  const toggleSound = useMJStore((s) => s.toggleSound);
  const runSecretCommand = useMJStore((s) => s.runSecretCommand);

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const navItems: PaletteItem[] = data.nav.items.map((nav) => ({
      id: `nav-${nav.id}`,
      group: data.palette.groups.navigation,
      label: nav.label,
      meta: `#${nav.id}`,
      icon: <Compass className="h-4 w-4 text-amber-400" />,
      run: () => {
        onNavigate(nav.id);
        onClose();
      },
    }));

    const projectItems: PaletteItem[] = data.projects.items.map((proj) => ({
      id: `proj-${proj.id}`,
      group: data.palette.groups.projects,
      label: proj.title,
      meta: proj.stack.slice(0, 3).join(" • "),
      icon: <FolderGit2 className="h-4 w-4 text-yellow-200" />,
      run: () => {
        onSelectProject(proj);
        onClose();
      },
    }));

    const mjItems: PaletteItem[] = [
      {
        id: "mj-spin",
        group: data.mj.stageTag,
        label: data.mj.paletteActions.spin,
        icon: <Sparkles className="h-4 w-4 text-amber-300" />,
        run: () => {
          runSecretCommand("heehee");
          onClose();
        },
      },
      {
        id: "mj-lean",
        group: data.mj.stageTag,
        label: data.mj.paletteActions.lean,
        icon: <Sparkles className="h-4 w-4 text-amber-300" />,
        run: () => {
          runSecretCommand("smooth");
          onClose();
        },
      },
      {
        id: "mj-thriller",
        group: data.mj.stageTag,
        label: data.mj.paletteActions.thriller,
        icon: <Sparkles className="h-4 w-4 text-rose-400" />,
        run: () => {
          runSecretCommand("thriller");
          onClose();
        },
      },
      {
        id: "mj-toestand",
        group: data.mj.stageTag,
        label: data.mj.paletteActions.toeStand,
        icon: <Sparkles className="h-4 w-4 text-yellow-200" />,
        run: () => {
          runSecretCommand("billie");
          onClose();
        },
      },
      {
        id: "mj-secrets",
        group: data.mj.stageTag,
        label: data.mj.paletteActions.openSecrets,
        icon: <Sparkles className="h-4 w-4 text-amber-400" />,
        run: () => {
          onClose();
          onOpenSecrets();
        },
      },
      {
        id: "mj-sound",
        group: data.mj.stageTag,
        label: soundEnabled ? data.mj.paletteActions.soundOff : data.mj.paletteActions.soundOn,
        icon: <Volume2 className="h-4 w-4 text-amber-300" />,
        run: () => {
          toggleSound();
          onClose();
        },
      },
    ];

    const actionItems: PaletteItem[] = [
      {
        id: "act-lang",
        group: data.palette.groups.actions,
        label: data.palette.actions.toggleLang,
        icon: <Globe className="h-4 w-4 text-rose-400" />,
        run: () => {
          toggleLang();
          onClose();
        },
      },
      {
        id: "act-email",
        group: data.palette.groups.actions,
        label: data.palette.actions.copyEmail,
        icon: <Copy className="h-4 w-4 text-amber-400" />,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: "act-whatsapp",
        group: data.palette.groups.actions,
        label: data.palette.actions.openWhatsapp,
        icon: <MessageCircle className="h-4 w-4 text-amber-300" />,
        run: () => {
          window.open(data.profile.whatsappUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-linkedin",
        group: data.palette.groups.actions,
        label: data.palette.actions.openLinkedin,
        icon: <ExternalLink className="h-4 w-4 text-slate-300" />,
        run: () => {
          window.open(data.profile.socials.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      ...(data.profile.socials.github
        ? [
            {
              id: "act-github",
              group: data.palette.groups.actions,
              label: data.palette.actions.openGithub,
              icon: <ExternalLink className="h-4 w-4 text-slate-300" />,
              run: () => {
                window.open(data.profile.socials.github, "_blank", "noopener,noreferrer");
                onClose();
              },
            },
          ]
        : []),
    ];

    return [...navItems, ...mjItems, ...projectItems, ...actionItems];
  }, [
    data,
    soundEnabled,
    onNavigate,
    onSelectProject,
    onCopyEmail,
    onOpenSecrets,
    toggleLang,
    toggleSound,
    runSecretCommand,
    onClose,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.meta && item.meta.toLowerCase().includes(q))
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (activeIndex >= filtered.length) {
      setActiveIndex(0);
    }
  }, [filtered.length, activeIndex]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      }
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      const target = filtered[activeIndex];
      if (target) target.run();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            initial={{ opacity: 0, y: 220, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.94 }}
            transition={{ delay: 0.18, type: "spring", stiffness: 270, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="stage-panel relative w-full max-w-xl overflow-hidden border-amber-400/45 bg-[#0b0914] shadow-stage-gold"
          >
            {/* Search Input */}
            <div className="relative flex items-center gap-3 border-b border-slate-800 px-4 py-3.5 pr-14">
              <Search className="h-4 w-4 text-amber-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder={data.palette.placeholder}
                className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
              />
              <RunawayCloseButton
                onClose={onClose}
                ariaLabel="Close Command Palette"
                className="absolute top-2 right-2.5"
              />
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-slate-400">
                  {data.palette.empty}
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.run}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                        isActive
                          ? "bg-amber-400/15 text-white border border-amber-400/35"
                          : "text-slate-300 border border-transparent hover:bg-white/5"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {item.icon}
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium">{item.label}</div>
                          {item.meta && (
                            <div className="truncate font-mono text-[11px] text-slate-400">
                              {item.meta}
                            </div>
                          )}
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] uppercase text-slate-500">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hint */}
            <div className="border-t border-slate-800 bg-[#07060b] px-4 py-2 font-mono text-[11px] text-slate-400">
              {data.palette.footerHint}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
