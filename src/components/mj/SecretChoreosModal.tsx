"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Lock, Play, Sparkles, Unlock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CHOREOS, useMJStore } from "@/store/useMJStore";
import { RunawayCloseButton } from "./RunawayCloseButton";

interface SecretChoreosModalProps {
  open: boolean;
  onClose: () => void;
}

export function SecretChoreosModal({ open, onClose }: SecretChoreosModalProps) {
  const { lang, data } = useLanguage();
  const unlockedChoreos = useMJStore((s) => s.unlockedChoreos);
  const playChoreo = useMJStore((s) => s.playChoreo);
  const runSecretCommand = useMJStore((s) => s.runSecretCommand);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="secrets-modal-title"
            initial={{ opacity: 0, y: 240, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 120, scale: 0.92 }}
            transition={{ delay: 0.24, type: "spring", stiffness: 250, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="stage-panel stage-corners relative max-h-[88vh] w-full max-w-2xl overflow-y-auto border-amber-400/45 bg-[#0c0a14] p-6 sm:p-8 shadow-stage-gold"
          >
            <RunawayCloseButton
              onClose={onClose}
              ariaLabel={data.projects.modal.closeLabel}
            />

            <div className="pr-12 space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 font-mono text-[11px] uppercase text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  {unlockedChoreos.length}/{CHOREOS.length} {data.mj.secrets.unlockedLabel}
                </span>
              </div>
              <h3
                id="secrets-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-white"
              >
                {data.mj.secrets.title}
              </h3>
              <p className="text-sm text-slate-300">{data.mj.secrets.subtitle}</p>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {CHOREOS.map((choreo) => {
                const isUnlocked = unlockedChoreos.includes(choreo.id);
                return (
                  <div
                    key={choreo.id}
                    className={`rounded-xl border p-4 transition-all ${
                      isUnlocked
                        ? "border-amber-400/45 bg-amber-400/10"
                        : "border-slate-800 bg-[#07060b]/80"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span
                        className={`inline-flex items-center gap-1 ${
                          isUnlocked ? "text-amber-300" : "text-slate-400"
                        }`}
                      >
                        {isUnlocked ? (
                          <Unlock className="h-3.5 w-3.5" />
                        ) : (
                          <Lock className="h-3.5 w-3.5" />
                        )}
                        {isUnlocked
                          ? data.mj.secrets.unlockedLabel
                          : data.mj.secrets.lockedLabel}
                      </span>
                      <span className="rounded bg-black/40 px-2 py-0.5 text-amber-200/80">
                        {choreo.code}
                      </span>
                    </div>

                    <div className="mt-2 font-display text-base font-bold text-white">
                      {lang === "pt" ? choreo.titlePt : choreo.titleEn}
                    </div>
                    <p className="mt-1 font-mono text-xs text-slate-400">
                      {lang === "pt" ? choreo.hintPt : choreo.hintEn}
                    </p>

                    {isUnlocked && (
                      <button
                        type="button"
                        onClick={() => {
                          playChoreo(choreo.id);
                          onClose();
                        }}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-rose-500 px-3 py-1.5 font-mono text-xs font-semibold text-slate-950 hover:brightness-110"
                      >
                        <Play className="h-3 w-3" />
                        <span>{data.mj.secrets.replayLabel}</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
              <p className="font-mono text-xs text-slate-400">{data.mj.secrets.hintFooter}</p>
              <button
                type="button"
                onClick={() => {
                  runSecretCommand("king");
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-400/15 px-3.5 py-2 font-mono text-xs font-semibold text-amber-200 hover:bg-amber-400/25"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{data.mj.secrets.unlockAllLabel}</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
