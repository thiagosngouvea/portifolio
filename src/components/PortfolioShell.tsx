"use client";

import React, { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import { Project } from "@/data/portfolio";
import { useMJInteractions } from "@/hooks/useMJInteractions";
import { useMJStore } from "@/store/useMJStore";
import { BillieJeanFloorTrail } from "./mj/BillieJeanFloorTrail";
import { ChoreoBanner } from "./mj/ChoreoBanner";
import { SecretChoreosModal } from "./mj/SecretChoreosModal";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { ProjectsSection } from "./ProjectsSection";
import { SkillsMatrixSection } from "./SkillsMatrixSection";
import { ExperienceSection } from "./ExperienceSection";
import { ContactSection } from "./ContactSection";
import { ProjectModal } from "./ProjectModal";
import { CommandPalette } from "./CommandPalette";
import { Footer } from "./Footer";

const MJStageOverlay = dynamic(
  () => import("./mj/MJStageOverlay").then((mod) => mod.MJStageOverlay),
  { ssr: false }
);

function PortfolioContent() {
  useMJInteractions();

  const { data } = useLanguage();
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [secretsOpen, setSecretsOpen] = useState(false);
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

  const openProject = useCallback(
    (projectId: string) => {
      useMJStore.getState().triggerModalSummon(data.mj.modalSummonCallout);
      setSelectedProjectId(projectId);
    },
    [data.mj.modalSummonCallout]
  );

  const openSecrets = useCallback(() => {
    useMJStore.getState().triggerModalSummon(data.mj.modalSummonCallout);
    setSecretsOpen(true);
  }, [data.mj.modalSummonCallout]);

  const openPalette = useCallback(() => {
    useMJStore.getState().triggerModalSummon(data.mj.modalSummonCallout);
    setPaletteOpen(true);
  }, [data.mj.modalSummonCallout]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => {
          if (!prev) {
            useMJStore.getState().triggerModalSummon(data.mj.modalSummonCallout);
          }
          return !prev;
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [data.mj.modalSummonCallout]);

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Billie Jean Illuminated Floor Trail & Subtle Stage Scanlines */}
      <BillieJeanFloorTrail />
      <div aria-hidden="true" className="stage-scanlines fixed inset-0 -z-10" />

      {/* GSAP Choreography Unlock Marquee */}
      <ChoreoBanner />

      <Navbar onOpenPalette={openPalette} onOpenSecrets={openSecrets} />

      <main className="flex-1">
        <HeroSection
          onNavigate={handleNavigate}
          onSelectProject={openProject}
          onOpenPalette={openPalette}
          onOpenSecrets={openSecrets}
        />

        <ProjectsSection onSelectProject={(project) => openProject(project.id)} />

        <SkillsMatrixSection onSelectProjectById={openProject} />

        <ExperienceSection />

        <ContactSection onCopyEmail={handleCopyEmail} />
      </main>

      <Footer onOpenPalette={openPalette} onOpenSecrets={openSecrets} />

      {/* Persistent Interactive 3D Three.js MJ Stage */}
      <MJStageOverlay onOpenSecrets={openSecrets} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onContactClick={() => {
          setSelectedProjectId(null);
          handleNavigate("contact");
        }}
      />

      <SecretChoreosModal
        open={secretsOpen}
        onClose={() => setSecretsOpen(false)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={handleNavigate}
        onSelectProject={(project) => openProject(project.id)}
        onCopyEmail={handleCopyEmail}
        onOpenSecrets={openSecrets}
      />

      {/* Floating Gold Stage Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            role="status"
            className="fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-xl border border-amber-400/50 bg-[#120f1c]/95 px-4 py-2.5 font-mono text-xs text-amber-200 shadow-stage-gold backdrop-blur-md"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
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
