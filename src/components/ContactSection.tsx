"use client";

import React, { useEffect, useState } from "react";
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Radio,
  Send,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface ContactSectionProps {
  onCopyEmail: () => void;
}

export function ContactSection({ onCopyEmail }: ContactSectionProps) {
  const { data } = useLanguage();
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(data.contact.form.topics[0]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [signalId, setSignalId] = useState<string | null>(null);

  useEffect(() => {
    setTopic(data.contact.form.topics[0]);
  }, [data.contact.form.topics]);

  const handleCopy = () => {
    onCopyEmail();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, message }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        signalId?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok || !payload.signalId) {
        setError(payload.error ?? data.contact.form.errorGeneric);
      } else {
        setSignalId(payload.signalId);
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setError(data.contact.form.errorGeneric);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="space-y-3 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
          {data.contact.eyebrow}
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
          {data.contact.title}
        </h2>
        <p className="text-slate-300 text-sm sm:text-base">{data.contact.subtitle}</p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {/* Left Column: Direct Copy & Social Links */}
        <div className="lg:col-span-5 space-y-5">
          <div className="stage-panel p-6 space-y-4">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                {data.contact.directTitle}
              </h3>
              <p className="mt-1 text-sm text-slate-300">{data.contact.directSubtitle}</p>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl border border-amber-400/30 bg-[#07060b] p-3.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                <span className="truncate font-mono text-sm text-slate-100">
                  {data.profile.email}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-all ${
                  copied
                    ? "bg-amber-400/25 text-amber-200 border border-amber-300/60"
                    : "bg-amber-400/15 text-amber-200 border border-amber-400/30 hover:bg-amber-400/25"
                }`}
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>
                  {copied ? data.contact.copiedEmailLabel : data.contact.copyEmailLabel}
                </span>
              </button>
            </div>

            {/* Availability */}
            <div className="rounded-xl border border-amber-400/25 bg-amber-400/5 p-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase text-amber-300">
                <Radio className="h-4 w-4 animate-pulse" />
                {data.contact.availabilityTitle}
              </div>
              <p className="mt-1.5 text-sm text-slate-200">{data.contact.availabilityDetail}</p>
            </div>
          </div>

          {/* Direct Channels & Socials */}
          <div className="stage-panel p-6">
            <div className="font-mono text-xs uppercase text-slate-400 mb-3">
              {data.contact.socialsTitle}
            </div>
            <div className="space-y-3">
              <a
                href={data.profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#07060b] px-4 py-3 text-sm text-slate-200 transition-all hover:border-amber-400/50 hover:text-amber-200"
              >
                <span className="flex items-center gap-2.5 font-medium">
                  <Linkedin className="h-4 w-4 text-amber-400" />
                  LinkedIn
                </span>
                <span className="font-mono text-xs text-slate-400">thiago-gouvêa</span>
              </a>

              <a
                href={data.profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#07060b] px-4 py-3 text-sm text-slate-200 transition-all hover:border-amber-400/50 hover:text-amber-200"
              >
                <span className="flex items-center gap-2.5 font-medium">
                  <MessageCircle className="h-4 w-4 text-yellow-200" />
                  WhatsApp
                </span>
                <span className="font-mono text-xs text-slate-400">{data.profile.phone}</span>
              </a>

              {data.profile.socials.github && (
                <a
                  href={data.profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#07060b] px-4 py-3 text-sm text-slate-200 transition-all hover:border-amber-400/50 hover:text-amber-200"
                >
                  <span className="flex items-center gap-2.5 font-medium">
                    <Github className="h-4 w-4 text-rose-400" />
                    GitHub
                  </span>
                  <span className="font-mono text-xs text-slate-400">Repos</span>
                </a>
              )}

              <div className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-[#07060b]/80 px-4 py-3 text-sm text-slate-300">
                <span className="flex items-center gap-2.5 font-medium">
                  <MapPin className="h-4 w-4 text-rose-400" />
                  {data.contact.locationLabel}
                </span>
                <span className="font-mono text-xs text-slate-400">Caruaru, PE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Encrypted Contact Form */}
        <div className="lg:col-span-7">
          <div className="stage-panel stage-corners p-6 sm:p-8 border-amber-400/30">
            <h3 className="font-display text-xl font-bold text-white">
              {data.contact.form.title}
            </h3>

            {signalId ? (
              <div className="mt-6 rounded-2xl border border-amber-400/45 bg-amber-400/10 p-6 text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-amber-400/50 bg-amber-400/20 text-amber-200">
                  <Check className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display text-xl font-bold text-white">
                    {data.contact.form.successTitle}
                  </h4>
                  <p className="text-sm text-slate-300">{data.contact.form.successSubtitle}</p>
                </div>
                <div className="inline-block rounded-lg border border-amber-400/35 bg-[#07060b] px-4 py-2 font-mono text-xs text-amber-200">
                  {data.contact.form.signalIdLabel}: {signalId}
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => setSignalId(null)}
                    className="rounded-xl border border-amber-400/35 bg-amber-400/10 px-4 py-2 text-xs font-medium text-amber-200 hover:bg-amber-400/20"
                  >
                    {data.contact.form.resetLabel}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs text-slate-300 mb-1.5"
                    >
                      {data.contact.form.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      minLength={2}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={data.contact.form.namePlaceholder}
                      className="w-full rounded-xl border border-slate-700 bg-[#07060b] px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs text-slate-300 mb-1.5"
                    >
                      {data.contact.form.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={data.contact.form.emailPlaceholder}
                      className="w-full rounded-xl border border-slate-700 bg-[#07060b] px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <span className="block font-mono text-xs text-slate-300 mb-2">
                    {data.contact.form.topicLabel}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {data.contact.form.topics.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTopic(t)}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                          topic === t
                            ? "border-amber-400 bg-amber-400/20 text-amber-200"
                            : "border-slate-800 bg-[#07060b] text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs text-slate-300 mb-1.5"
                  >
                    {data.contact.form.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    minLength={10}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={data.contact.form.messagePlaceholder}
                    className="w-full rounded-xl border border-slate-700 bg-[#07060b] px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="rounded-lg border border-rose-500/35 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-300">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-300 to-rose-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-stage-gold transition-all hover:brightness-110 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {submitting
                      ? data.contact.form.submittingLabel
                      : data.contact.form.submitLabel}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
