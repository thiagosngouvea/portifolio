"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Activity, ArrowRight, CheckCircle2, Cpu, Layers } from "lucide-react";
import { SkillDomain, SkillItem } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

interface SkillsMatrixSectionProps {
  onSelectProjectById: (projectId: string) => void;
}

export function SkillsMatrixSection({ onSelectProjectById }: SkillsMatrixSectionProps) {
  const { data } = useLanguage();
  const [activeDomain, setActiveDomain] = useState<"all" | SkillDomain>("all");
  const [selectedSkillId, setSelectedSkillId] = useState<string>(data.skills.items[0].id);

  const visibleSkills = useMemo(() => {
    if (activeDomain === "all") return data.skills.items;
    return data.skills.items.filter((item) => item.domain === activeDomain);
  }, [activeDomain, data.skills.items]);

  useEffect(() => {
    if (!visibleSkills.some((s) => s.id === selectedSkillId) && visibleSkills.length > 0) {
      setSelectedSkillId(visibleSkills[0].id);
    }
  }, [visibleSkills, selectedSkillId]);

  const selectedSkill: SkillItem =
    data.skills.items.find((s) => s.id === selectedSkillId) ?? data.skills.items[0];

  const relatedProjects = useMemo(
    () =>
      data.projects.items.filter((project) =>
        selectedSkill.relatedProjectIds.includes(project.id)
      ),
    [data.projects.items, selectedSkill.relatedProjectIds]
  );

  return (
    <section id="skills" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="space-y-3 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
          {data.skills.eyebrow}
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
          {data.skills.title}
        </h2>
        <p className="text-slate-300 text-sm sm:text-base">{data.skills.subtitle}</p>
      </div>

      {/* Full-Stack Pipeline Interactive Bar */}
      <div className="mt-8 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-slate-400">{data.skills.pipelineTitle}</span>
          <button
            type="button"
            onClick={() => setActiveDomain("all")}
            className={`rounded-lg border px-3 py-1 font-mono text-xs transition-all ${
              activeDomain === "all"
                ? "border-amber-400 bg-amber-400/20 text-amber-200"
                : "border-slate-800 bg-[#120f1c] text-slate-400 hover:text-slate-200"
            }`}
          >
            {data.skills.allLayersLabel}
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {data.skills.domains.map((domain, idx) => {
            const isSelected = activeDomain === domain.key;
            return (
              <button
                key={domain.key}
                type="button"
                onClick={() =>
                  setActiveDomain((prev) => (prev === domain.key ? "all" : domain.key))
                }
                className={`relative flex items-center justify-between rounded-xl border p-4 text-left transition-all ${
                  isSelected
                    ? "border-amber-400/75 bg-amber-400/12 shadow-stage-gold"
                    : "border-amber-400/20 bg-[#120f1c]/75 hover:border-amber-400/45"
                }`}
              >
                <div>
                  <div className="font-mono text-[11px] text-amber-400">
                    LAYER {domain.step}
                  </div>
                  <div className="mt-0.5 font-display text-base font-bold text-white">
                    {domain.label}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-400">{domain.shortDesc}</div>
                </div>
                {idx < 2 ? (
                  <ArrowRight className="hidden md:block h-4 w-4 shrink-0 text-amber-400/70" />
                ) : (
                  <Layers className="hidden md:block h-4 w-4 shrink-0 text-rose-400/80" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Matrix + Sticky Telemetry Inspector */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* Skill Cards Grid */}
        <div className="lg:col-span-7 grid gap-3 sm:grid-cols-2">
          {visibleSkills.map((skill) => {
            const isSelected = skill.id === selectedSkill.id;
            return (
              <button
                key={skill.id}
                type="button"
                onClick={() => setSelectedSkillId(skill.id)}
                className={`group rounded-xl border p-4 text-left transition-all ${
                  isSelected
                    ? "border-amber-400 bg-amber-400/12 shadow-stage-gold"
                    : "border-amber-400/15 bg-[#120f1c]/75 hover:border-amber-400/45"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-display text-sm sm:text-base font-semibold text-white group-hover:text-amber-200">
                      {skill.name}
                    </div>
                    <div className="mt-1 flex items-center gap-2 font-mono text-[11px] text-slate-400">
                      <span className="rounded bg-black/50 px-1.5 py-0.5 text-amber-200">
                        {skill.tier}
                      </span>
                      <span>• {skill.years}</span>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold text-amber-300">
                    {skill.level}%
                  </span>
                </div>

                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-black/60">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className={`h-full rounded-full ${
                      skill.domain === "frontend"
                        ? "bg-gradient-to-r from-amber-400 to-yellow-200"
                        : skill.domain === "backend"
                          ? "bg-gradient-to-r from-rose-500 to-amber-400"
                          : "bg-gradient-to-r from-fuchsia-500 to-amber-400"
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Sticky Live Telemetry Inspector */}
        <div className="lg:col-span-5">
          <div className="stage-panel stage-corners lg:sticky lg:top-24 p-6 space-y-5 border-amber-400/30">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 font-mono text-xs uppercase text-amber-400">
                <Activity className="h-4 w-4 animate-pulse" />
                {data.skills.inspector.title}
              </div>
              <span className="rounded border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[11px] text-amber-200">
                {selectedSkill.tier}
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <Cpu className="h-5 w-5 text-amber-300" />
                <h3 className="font-display text-2xl font-bold text-white">
                  {selectedSkill.name}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {selectedSkill.summary}
              </p>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-800 bg-[#07060b] p-3">
                <div className="font-mono text-[11px] text-slate-400">
                  {data.skills.inspector.proficiencyLabel}
                </div>
                <div className="mt-1 font-display text-xl font-bold text-amber-300">
                  {selectedSkill.level}%
                </div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-[#07060b] p-3">
                <div className="font-mono text-[11px] text-slate-400">
                  {data.skills.inspector.experienceLabel}
                </div>
                <div className="mt-1 font-display text-xl font-bold text-yellow-100">
                  {selectedSkill.years}
                </div>
              </div>
            </div>

            {/* Highlights */}
            <div>
              <div className="font-mono text-xs uppercase text-slate-400 mb-2.5">
                {data.skills.inspector.highlightsTitle}
              </div>
              <ul className="space-y-2">
                {selectedSkill.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Linked Projects */}
            <div className="border-t border-slate-800 pt-4">
              <div className="font-mono text-xs uppercase text-slate-400 mb-2.5">
                {data.skills.inspector.relatedProjectsTitle}
              </div>
              {relatedProjects.length === 0 ? (
                <p className="text-xs text-slate-400">{data.skills.inspector.noProjectsLabel}</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {relatedProjects.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => onSelectProjectById(proj.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 font-mono text-xs text-amber-200 transition-colors hover:border-amber-300 hover:bg-amber-400/20"
                    >
                      <span>{proj.title}</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
