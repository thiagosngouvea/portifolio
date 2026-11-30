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
        <p className="font-mono text-xs uppercase tracking-widest text-rose-400">
          {data.experience.eyebrow}
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
          {data.experience.title}
        </h2>
        <p className="text-slate-300 text-sm sm:text-base">{data.experience.subtitle}</p>
      </div>

      {/* Stage Circuit Timeline */}
      <div className="relative mt-12 pl-6 sm:pl-10">
        {/* Glowing vertical gold/crimson rail */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-2 sm:left-4 w-0.5 bg-gradient-to-b from-amber-400 via-yellow-200 to-rose-500 opacity-55"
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
              {/* Stage Node */}
              <span
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[30px] top-6 flex h-4 w-4 items-center justify-center rounded-full border border-amber-300 bg-[#07060b] shadow-stage-gold"
              >
                <span className="h-2 w-2 rounded-full bg-amber-400" />
              </span>

              <div className="stage-panel p-6 sm:p-7">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">{item.role}</h3>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-amber-300">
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
                  <span className="w-fit rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1 font-mono text-xs text-rose-200">
                    {item.period}
                  </span>
                </div>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {item.achievements.map((ach) => (
                    <li key={ach} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <Zap className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-black/50 px-2.5 py-1 font-mono text-xs text-amber-200/90"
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
        className="mt-14 stage-panel stage-corners p-6 sm:p-7 border-amber-400/30"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-400/15 text-amber-300 shadow-stage-gold">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-amber-400">
                {data.education.eyebrow}
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-white">
                {data.education.degree}
              </h3>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-amber-200">
                <span className="font-medium">{data.education.institution}</span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5" />
                  {data.education.location}
                </span>
              </div>
            </div>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-amber-400/30 bg-amber-400/10 px-3.5 py-1.5 font-mono text-xs text-amber-200">
            <Calendar className="h-3.5 w-3.5" />
            <span>{data.education.period}</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
