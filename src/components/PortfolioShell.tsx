"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import { Project } from "@/data/portfolio";
import { CyberCanvas } from "./CyberCanvas";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { ProjectsSection } from "./ProjectsSection";
import { SkillsMatrixSection } from "./SkillsMatrixSection";
import { ExperienceSection } from "./ExperienceSection";
import { ContactSection } from "./ContactSection";
import { ProjectModal } from "./ProjectModal";
import { CommandPalette } from "./CommandPalette";
import { Footer } from "./Footer";

function PortfolioContent() {
  const { data } = useLanguage();
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [matrixBurst, setMatrixBurst] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const selectedProject: Project | null = selectedProjectId
    ? (data.projects.items.find((p) => p.id === selectedProjectId) ?? null)
    : null;

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(data.profile.email).catch(() => {});
    }
    showToast(data.toast.emailCopied);
  }, [data.profile.email, data.toast.emailCopied, showToast]);

  const handleTriggerMatrix = useCallback(() => {
    setMatrixBurst(true);
    showToast(data.toast.matrixActivated);
    window.setTimeout(() => setMatrixBurst(false), 2800);
  }, [data.toast.matrixActivated, showToast]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Background 3D/Constellation Canvas & Subtle Cyber Scanlines */}
      <CyberCanvas matrixBurst={matrixBurst} />
      <div aria-hidden="true" className="cyber-scanlines fixed inset-0 -z-10" />

      {/* Matrix Surge Overlay */}
      <AnimatePresence>
        {matrixBurst && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-30 border-2 border-emerald-400/35 shadow-[inset_0_0_90px_rgba(16,255,136,0.16)]"
          />
        )}
      </AnimatePresence>

      <Navbar onOpenPalette={() => setPaletteOpen(true)} />

      <main className="flex-1">
        <HeroSection
          onNavigate={handleNavigate}
          onSelectProject={(id) => setSelectedProjectId(id)}
          onOpenPalette={() => setPaletteOpen(true)}
          onTriggerMatrix={handleTriggerMatrix}
        />

        <ProjectsSection onSelectProject={(project) => setSelectedProjectId(project.id)} />

        <SkillsMatrixSection
          onSelectProjectById={(projectId) => setSelectedProjectId(projectId)}
        />

        <ExperienceSection />

        <ContactSection onCopyEmail={handleCopyEmail} />
      </main>

      <Footer onOpenPalette={() => setPaletteOpen(true)} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onContactClick={() => {
          setSelectedProjectId(null);
          handleNavigate("contact");
        }}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={handleNavigate}
        onSelectProject={(project) => setSelectedProjectId(project.id)}
        onCopyEmail={handleCopyEmail}
        onTriggerMatrix={handleTriggerMatrix}
      />

      {/* Floating Cyber Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            role="status"
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-[#070c17]/95 px-4 py-2.5 font-mono text-xs text-emerald-300 shadow-neon-emerald backdrop-blur-md"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function PortfolioShell() {
  return (
    <LanguageProvider>
      <PortfolioContent />
    </LanguageProvider>
  );
}
