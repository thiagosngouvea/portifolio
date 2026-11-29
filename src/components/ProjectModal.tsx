"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Lock,
  MessageSquare,
  ShieldAlert,
  Wrench,
  X,
} from "lucide-react";
import { Project } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onContactClick?: () => void;
}

export function ProjectModal({ project, onClose, onContactClick }: ProjectModalProps) {
  const { data } = useLanguage();

  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  const hasPublicLinks = Boolean(project?.repoUrl || project?.liveUrl);

  return (
    <AnimatePresence>
      {project && (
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
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="cyber-panel hud-corners relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border-cyan-400/35 bg-[#070c17] p-6 sm:p-8 shadow-neon-cyan"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label={data.projects.modal.closeLabel}
              className="absolute top-4 right-4 rounded-lg border border-slate-700 bg-slate-900/90 p-2 text-slate-300 transition-colors hover:border-cyan-400/60 hover:text-cyan-300"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header */}
            <div className="pr-10 space-y-2">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 uppercase text-cyan-300">
                  {project.category}
                </span>
                {project.organization && (
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 text-violet-200">
                    <Building2 className="h-3 w-3" />
                    {project.organization}
                  </span>
                )}
                <span className="text-slate-400">• {project.year}</span>
                <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-300">
                  {data.projects.modal.metricLabel}: {project.metric}
                </span>
              </div>
              <h3
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-white"
              >
                {project.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-300">{project.summary}</p>
            </div>

            {/* Visual Preview */}
            <div className="mt-5">
              <ProjectVisual type={project.visualType} />
            </div>

            {/* Challenge vs Solution */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase text-rose-300">
                  <ShieldAlert className="h-4 w-4" />
                  {data.projects.modal.challengeTitle}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.challenge}</p>
              </div>
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase text-emerald-300">
                  <Wrench className="h-4 w-4" />
                  {data.projects.modal.solutionTitle}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.solution}</p>
              </div>
            </div>

            {/* Architecture Highlights */}
            <div className="mt-6 rounded-xl border border-cyan-500/20 bg-[#0b1120]/70 p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase text-cyan-300">
                <Layers className="h-4 w-4" />
                {data.projects.modal.architectureTitle}
              </div>
              <ul className="mt-3 space-y-2">
                {project.architecture.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mt-6">
              <div className="font-mono text-xs uppercase text-slate-400 mb-2.5">
                {data.projects.modal.stackTitle}
              </div>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Links / Corporate NDA Footer */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
              {hasPublicLinks ? (
                <div className="flex w-full flex-wrap items-center justify-end gap-3">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                    >
                      <Github className="h-4 w-4" />
                      {data.projects.modal.repoLabel}
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-all hover:brightness-110"
                    >
                      <ExternalLink className="h-4 w-4" />
                      {data.projects.modal.liveDemoLabel}
                    </a>
                  )}
                </div>
              ) : (
                <>
                  <div className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-2 font-mono text-xs text-slate-300">
                    <Lock className="h-3.5 w-3.5 text-amber-300" />
                    <span>{data.projects.modal.privateCodeBadge}</span>
                  </div>
                  {onContactClick && (
                    <button
                      type="button"
                      onClick={onContactClick}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-all hover:brightness-110"
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>{data.projects.modal.discussProjectLabel}</span>
                    </button>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
