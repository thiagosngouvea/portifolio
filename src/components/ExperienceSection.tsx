"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, GraduationCap, MapPin, Zap } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function ExperienceSection() {
  const { data } = useLanguage();

  return (
    <section id="experience" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="space-y-3 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-violet-400">
          {data.experience.eyebrow}
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
          {data.experience.title}
        </h2>
        <p className="text-slate-300 text-sm sm:text-base">{data.experience.subtitle}</p>
      </div>

      {/* Circuit Timeline */}
      <div className="relative mt-12 pl-6 sm:pl-10">
        {/* Glowing vertical rail */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-2 sm:left-4 w-0.5 bg-gradient-to-b from-cyan-400 via-emerald-400 to-violet-500 opacity-50"
        />

        <div className="space-y-8">
          {data.experience.items.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="relative"
            >
              {/* Circuit Node */}
              <span
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[30px] top-6 flex h-4 w-4 items-center justify-center rounded-full border border-cyan-300 bg-[#05070d] shadow-neon-cyan"
              >
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
              </span>

              <div className="cyber-panel p-6 sm:p-7">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">{item.role}</h3>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-cyan-300">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Briefcase className="h-4 w-4" />
                        {item.company}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-400 text-xs">
                        <MapPin className="h-3.5 w-3.5" />
                        {item.location}
                      </span>
                    </div>
                  </div>
                  <span className="w-fit rounded-lg border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-xs text-violet-200">
                    {item.period}
                  </span>
                </div>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {item.achievements.map((ach) => (
                    <li key={ach} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <Zap className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono text-xs text-cyan-200/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Education Block */}
      <motion.div
        id="education"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4 }}
        className="mt-14 cyber-panel hud-corners p-6 sm:p-7 border-emerald-500/25"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-500/10 text-emerald-300 shadow-neon-emerald">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-emerald-400">
                {data.education.eyebrow}
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-white">
                {data.education.degree}
              </h3>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-cyan-300">
                <span className="font-medium">{data.education.institution}</span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5" />
                  {data.education.location}
                </span>
              </div>
            </div>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs text-emerald-200">
            <Calendar className="h-3.5 w-3.5" />
            <span>{data.education.period}</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
