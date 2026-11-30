"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Search, Sparkles } from "lucide-react";
import { Project, ProjectCategory } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const { data } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<"all" | ProjectCategory>("all");
  const [query, setQuery] = useState("");

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.projects.items.filter((project) => {
      const catMatch = activeCategory === "all" || project.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.tagline.toLowerCase().includes(q) ||
        (project.organization?.toLowerCase().includes(q) ?? false) ||
        project.stack.some((tech) => tech.toLowerCase().includes(q))
      );
    });
  }, [data.projects.items, activeCategory, query]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mx", `${x}px`);
    e.currentTarget.style.setProperty("--my", `${y}px`);
  };

  return (
    <section id="projects" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="space-y-3 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
          {data.projects.eyebrow}
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
          {data.projects.title}
        </h2>
        <p className="text-slate-300 text-sm sm:text-base">{data.projects.subtitle}</p>
      </div>

      {/* Filters & Search */}
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {data.projects.categories.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCategory(cat.key)}
                className={`relative rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
                  isActive ? "text-slate-950 font-semibold" : "text-slate-300 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-300 to-rose-400 shadow-stage-gold"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Quick Search */}
        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={data.projects.searchPlaceholder}
            className="w-full rounded-xl border border-amber-400/20 bg-[#120f1c]/85 py-2.5 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-500 focus:border-amber-400/60 focus:outline-none"
          />
        </div>
      </div>

      {/* Grid */}
      {filteredProjects.length === 0 ? (
        <div className="mt-10 stage-panel p-10 text-center text-slate-400">
          {data.projects.emptyState}
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              onMouseMove={handleMouseMove}
              onClick={() => onSelectProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              className="stage-panel billie-spotlight-card group flex cursor-pointer flex-col justify-between p-5 transition-transform duration-300 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-amber-400/60"
            >
              <div>
                <ProjectVisual type={project.visualType} compact />

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-md border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 uppercase text-amber-200">
                      {project.category}
                    </span>
                    {project.organization && (
                      <span className="rounded-md border border-rose-500/30 bg-rose-500/10 px-2 py-0.5 text-rose-200">
                        {project.organization}
                      </span>
                    )}
                  </div>
                  <span className="flex items-center gap-1 text-amber-200">
                    <Sparkles className="h-3 w-3 shrink-0" />
                    <span className="truncate">{project.metric}</span>
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-white transition-colors group-hover:text-amber-300">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300/90">
                  {project.tagline}
                </p>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-black/50 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 4 && (
                    <span className="rounded-md border border-slate-800 bg-black/50 px-2 py-0.5 font-mono text-[11px] text-slate-400">
                      +{project.stack.length - 4}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-amber-400/15 pt-3 font-mono text-xs text-amber-300">
                  <span>{data.projects.inspectLabel}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
