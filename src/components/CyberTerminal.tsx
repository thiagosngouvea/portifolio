"use client";

import React, { useEffect, useRef, useState } from "react";
import { Terminal as TerminalIcon } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CHOREOS, useMJStore } from "@/store/useMJStore";

interface CyberTerminalProps {
  onNavigate: (sectionId: string) => void;
  onSelectProject: (projectId: string) => void;
  onOpenSecrets: () => void;
}

interface LogLine {
  id: number;
  kind: "system" | "input" | "output" | "error" | "accent";
  text: string;
}

const VALID_COMMANDS = [
  "help",
  "whoami",
  "projects",
  "skills",
  "experience",
  "education",
  "contact",
  "goto",
  "open",
  "lang",
  "heehee",
  "smooth",
  "annie",
  "thriller",
  "billie",
  "moonwalk",
  "king",
  "choreos",
  "clear",
];

export function CyberTerminal({
  onNavigate,
  onSelectProject,
  onOpenSecrets,
}: CyberTerminalProps) {
  const { lang, toggleLang, data } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [clock, setClock] = useState("--:--:--");
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [logs, setLogs] = useState<LogLine[]>(() => [
    { id: 1, kind: "system", text: data.terminal.welcomeLines[0] },
    { id: 2, kind: "accent", text: data.terminal.welcomeLines[1] },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextId = useRef(10);

  useEffect(() => {
    setMounted(true);
    const updateClock = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    setLogs([
      { id: nextId.current++, kind: "system", text: data.terminal.welcomeLines[0] },
      { id: nextId.current++, kind: "accent", text: data.terminal.welcomeLines[1] },
    ]);
  }, [lang, data.terminal.welcomeLines]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const appendLines = (items: { kind: LogLine["kind"]; text: string }[]) => {
    setLogs((prev) => [
      ...prev.slice(-60),
      ...items.map((item) => ({
        id: nextId.current++,
        kind: item.kind,
        text: item.text,
      })),
    ]);
  };

  const runCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev].slice(0, 30));
    setHistoryIdx(-1);

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(" ").toLowerCase();

    appendLines([{ kind: "input", text: `thiago@moonwalk:~$ ${trimmed}` }]);

    if (cmd === "clear") {
      setLogs([]);
      return;
    }

    if (cmd === "help") {
      appendLines(data.terminal.helpText.map((line) => ({ kind: "output", text: line })));
      return;
    }

    if (cmd === "whoami") {
      appendLines(data.terminal.whoamiText.map((line) => ({ kind: "accent", text: line })));
      return;
    }

    if (cmd === "education") {
      appendLines(data.terminal.educationText.map((line) => ({ kind: "accent", text: line })));
      onNavigate("education");
      return;
    }

    if (cmd === "choreos") {
      const unlocked = useMJStore.getState().unlockedChoreos;
      appendLines([
        {
          kind: "accent",
          text: `${unlocked.length}/${CHOREOS.length} ${data.mj.secrets.unlockedLabel} — opening backstage...`,
        },
      ]);
      onOpenSecrets();
      return;
    }

    // Secret MJ choreography commands
    const secretRes = useMJStore.getState().runSecretCommand(cmd);
    if (secretRes.matched) {
      if (secretRes.unlockedAll) {
        appendLines([
          {
            kind: "accent",
            text:
              lang === "pt"
                ? "KING OF POP :: Todas as 4 coreografias desbloqueadas no palco 3D!"
                : "KING OF POP :: All 4 choreographies unlocked on the 3D stage!",
          },
        ]);
      } else if (secretRes.choreo) {
        appendLines([
          {
            kind: "accent",
            text: `STAGE :: ${secretRes.choreo.callout} (${
              lang === "pt" ? secretRes.choreo.titlePt : secretRes.choreo.titleEn
            })`,
          },
        ]);
      }
      return;
    }

    if (cmd === "projects") {
      const lines = data.projects.items.map(
        (p) => `• [${p.id}] ${p.title} (${p.organization ?? p.category.toUpperCase()})`
      );
      appendLines([
        ...lines.map((text) => ({ kind: "output" as const, text })),
        {
          kind: "accent",
          text:
            lang === "pt"
              ? "Dica: execute 'open sendapi-mcp' para inspecionar um case."
              : "Tip: run 'open sendapi-mcp' to inspect a case modal.",
        },
      ]);
      onNavigate("projects");
      return;
    }

    if (cmd === "skills") {
      const domains = data.skills.domains.map(
        (d) => `• ${d.step} ${d.label}: ${d.shortDesc}`
      );
      appendLines(domains.map((text) => ({ kind: "output", text })));
      onNavigate("skills");
      return;
    }

    if (cmd === "experience") {
      appendLines([
        { kind: "accent", text: `${data.terminal.navigatingText} experience` },
      ]);
      onNavigate("experience");
      return;
    }

    if (cmd === "contact") {
      appendLines([
        { kind: "accent", text: `${data.terminal.navigatingText} contact` },
      ]);
      onNavigate("contact");
      return;
    }

    if (cmd === "goto") {
      const validTargets = ["hero", "projects", "skills", "experience", "contact"];
      if (validTargets.includes(arg)) {
        appendLines([{ kind: "accent", text: `${data.terminal.navigatingText} #${arg}` }]);
        onNavigate(arg);
      } else {
        appendLines([
          {
            kind: "error",
            text: `Targets: ${validTargets.join(" | ")}`,
          },
        ]);
      }
      return;
    }

    if (cmd === "open") {
      const match = data.projects.items.find((p) => p.id.toLowerCase() === arg);
      if (match) {
        appendLines([
          { kind: "accent", text: `${data.terminal.openingProjectText} ${match.title}` },
        ]);
        onSelectProject(match.id);
      } else {
        appendLines([
          {
            kind: "error",
            text: `${data.terminal.projectNotFoundText} ${data.projects.items
              .map((p) => p.id)
              .join(", ")}`,
          },
        ]);
      }
      return;
    }

    if (cmd === "lang") {
      const nextLang = lang === "pt" ? "EN" : "PT-BR";
      toggleLang();
      appendLines([{ kind: "accent", text: `${data.terminal.switchedLangText} ${nextLang}` }]);
      return;
    }

    appendLines([{ kind: "error", text: data.terminal.unknownCommand }]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand(input);
      setInput("");
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
        return;
      }
      const nextIdx = historyIdx - 1;
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
      return;
    }

    if (e.key === "Tab") {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = VALID_COMMANDS.find((c) => c.startsWith(val));
      if (match) {
        setInput(match === "open" || match === "goto" ? `${match} ` : match);
      }
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="stage-panel stage-corners flex h-full min-h-[380px] flex-col overflow-hidden border-amber-400/35 shadow-stage-gold"
    >
      {/* Terminal Top Bar */}
      <div className="flex items-center justify-between border-b border-amber-400/20 bg-[#0b0913]/95 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-100/80" />
          <span className="ml-2 flex items-center gap-1.5 font-mono text-xs text-slate-300">
            <TerminalIcon className="h-3.5 w-3.5 text-amber-400" />
            {data.terminal.title}
          </span>
        </div>
        <span className="font-mono text-[11px] text-amber-300/85">
          {mounted ? clock : "--:--:--"}
        </span>
      </div>

      {/* Output Log */}
      <div
        ref={scrollRef}
        className="flex-1 space-y-1.5 overflow-y-auto px-4 py-3 font-mono text-xs leading-relaxed max-h-[260px]"
      >
        {logs.map((line) => (
          <div
            key={line.id}
            className={
              line.kind === "input"
                ? "text-amber-300 font-semibold"
                : line.kind === "accent"
                  ? "text-yellow-200"
                  : line.kind === "error"
                    ? "text-rose-400"
                    : line.kind === "system"
                      ? "text-rose-300"
                      : "text-slate-300 whitespace-pre-wrap"
            }
          >
            {line.text}
          </div>
        ))}
      </div>

      {/* Quick Chips */}
      <div className="flex flex-wrap gap-1.5 border-t border-amber-400/15 bg-[#0b0913]/70 px-4 py-2">
        {data.terminal.quickCommands.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              runCommand(cmd);
            }}
            className="rounded-md border border-amber-400/25 bg-amber-400/5 px-2 py-0.5 font-mono text-[11px] text-amber-200 transition-colors hover:border-amber-300/60 hover:bg-amber-400/15"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Command Prompt */}
      <div className="flex items-center gap-2 border-t border-amber-400/20 bg-[#07060b] px-4 py-2.5 font-mono text-xs">
        <span className="shrink-0 text-rose-400">thiago@moonwalk:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={data.terminal.placeholder}
          aria-label="Interactive MJ backstage terminal"
          className="w-full bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none"
        />
      </div>
    </div>
  );
}
