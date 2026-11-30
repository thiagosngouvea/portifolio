"use client";

import { create } from "zustand";
import { playMJEffect } from "@/lib/mjAudio";

export type MJMode =
  | "idle"
  | "moonwalk"
  | "dance"
  | "impatient"
  | "lean"
  | "spin"
  | "thriller"
  | "toeStand"
  | "dodge"
  | "hatTip"
  | "gloveWave"
  | "pullUp";

export type ChoreoId =
  | "smooth-lean"
  | "super-spin"
  | "thriller-groove"
  | "billie-toe";

export type HoveredPart = "none" | "hat" | "glove" | "body";

export interface ChoreoDefinition {
  id: ChoreoId;
  code: string;
  aliases: string[];
  mode: MJMode;
  titlePt: string;
  titleEn: string;
  hintPt: string;
  hintEn: string;
  callout: string;
}

export const CHOREOS: ChoreoDefinition[] = [
  {
    id: "super-spin",
    code: "heehee",
    aliases: ["spin"],
    mode: "spin",
    titlePt: "Giro 360° & Freeze",
    titleEn: "360° Concert Spin",
    hintPt: 'Digite "heehee" ou "spin"',
    hintEn: 'Type "heehee" or "spin"',
    callout: "HEE-HEE! 360° SPIN!",
  },
  {
    id: "smooth-lean",
    code: "smooth",
    aliases: ["annie", "lean"],
    mode: "lean",
    titlePt: "Inclinação 45° Smooth Criminal",
    titleEn: "Smooth Criminal 45° Lean",
    hintPt: 'Digite "smooth" ou "annie"',
    hintEn: 'Type "smooth" or "annie"',
    callout: "ANNIE, ARE YOU OK? 45° LEAN!",
  },
  {
    id: "thriller-groove",
    code: "thriller",
    aliases: ["zombie"],
    mode: "thriller",
    titlePt: "Coreografia Thriller",
    titleEn: "Thriller Zombie Groove",
    hintPt: 'Digite "thriller" ou "zombie"',
    hintEn: 'Type "thriller" or "zombie"',
    callout: "IT'S CLOSE TO MIDNIGHT! THRILLER!",
  },
  {
    id: "billie-toe",
    code: "billie",
    aliases: ["moonwalk", "toestand"],
    mode: "toeStand",
    titlePt: "Tip-Toe Freeze Billie Jean",
    titleEn: "Billie Jean Tip-Toe Freeze",
    hintPt: 'Digite "billie" ou "moonwalk"',
    hintEn: 'Type "billie" or "moonwalk"',
    callout: "BILLIE JEAN! TIP-TOE FREEZE!",
  },
];

interface ChoreoBannerState {
  id: number;
  titlePt: string;
  titleEn: string;
  callout: string;
}

interface CalloutState {
  id: number;
  text: string;
}

interface MJStoreState {
  mode: MJMode;
  stageX: number;
  hoveredPart: HoveredPart;
  scrollVelocity: number;
  scrollDirection: 1 | -1;
  lastScrollAt: number;
  clickStreak: number;
  lastClickAt: number;
  lastActivityAt: number;
  unlockedChoreos: ChoreoId[];
  choreoBanner: ChoreoBannerState | null;
  callout: CalloutState | null;
  dodgeCount: number;
  soundEnabled: boolean;
  stageMinimized: boolean;
  beatPulseCount: number;
  pullSeq: number;

  setStageX: (x: number) => void;
  setHoveredPart: (part: HoveredPart) => void;
  triggerHatTip: () => void;
  triggerGloveWave: () => void;
  triggerQuickDance: () => void;
  triggerModalSummon: (calloutText?: string) => void;
  triggerScrollMoonwalk: (deltaY: number) => void;
  registerClick: () => void;
  checkIdle: () => void;
  recordActivity: () => void;
  triggerDodge: (calloutText: string) => void;
  resetDodge: () => void;
  runSecretCommand: (raw: string) => {
    matched: boolean;
    unlockedAll?: boolean;
    choreo?: ChoreoDefinition;
  };
  playChoreo: (id: ChoreoId) => void;
  toggleSound: () => void;
  toggleStageMinimized: () => void;
  clearChoreoBanner: () => void;
  triggerCallout: (text: string) => void;
}

let modeTimer: ReturnType<typeof setTimeout> | null = null;
let calloutSeq = 1;
let bannerSeq = 1;

function scheduleIdleReset(
  set: (partial: Partial<MJStoreState>) => void,
  get: () => MJStoreState,
  delayMs: number,
  expectedModes: MJMode[]
) {
  if (modeTimer) clearTimeout(modeTimer);
  modeTimer = setTimeout(() => {
    const current = get().mode;
    if (expectedModes.includes(current)) {
      set({ mode: "idle", scrollVelocity: 0 });
    }
  }, delayMs);
}

const SPECIAL_MODES: MJMode[] = ["lean", "spin", "thriller", "toeStand"];

export const useMJStore = create<MJStoreState>((set, get) => ({
  mode: "idle",
  stageX: 0.45,
  hoveredPart: "none",
  scrollVelocity: 0,
  scrollDirection: 1,
  lastScrollAt: 0,
  clickStreak: 0,
  lastClickAt: 0,
  lastActivityAt: Date.now(),
  unlockedChoreos: [],
  choreoBanner: null,
  callout: null,
  dodgeCount: 0,
  soundEnabled: false,
  stageMinimized: false,
  beatPulseCount: 0,
  pullSeq: 0,

  setStageX: (x: number) => {
    const clamped = Math.max(-0.85, Math.min(0.85, x));
    if (Math.abs(clamped - get().stageX) > 0.015) {
      set({ stageX: clamped });
    }
  },

  setHoveredPart: (part: HoveredPart) => {
    if (get().hoveredPart !== part) {
      set({ hoveredPart: part });
    }
  },

  triggerHatTip: () => {
    const state = get();
    if (state.soundEnabled) playMJEffect("snap");
    set({
      mode: "hatTip",
      lastActivityAt: Date.now(),
      beatPulseCount: state.beatPulseCount + 1,
      callout: { id: calloutSeq++, text: "HEE-HEE! 🎩" },
    });
    scheduleIdleReset(set, get, 1800, ["hatTip"]);
  },

  triggerGloveWave: () => {
    const state = get();
    if (state.soundEnabled) playMJEffect("unlock");
    set({
      mode: "gloveWave",
      lastActivityAt: Date.now(),
      beatPulseCount: state.beatPulseCount + 1,
      callout: { id: calloutSeq++, text: "OW! SHAMONE! ✨" },
    });
    scheduleIdleReset(set, get, 2200, ["gloveWave"]);
  },

  triggerQuickDance: () => {
    const state = get();
    if (state.soundEnabled) playMJEffect("dance");
    set({
      mode: "dance",
      lastActivityAt: Date.now(),
      beatPulseCount: state.beatPulseCount + 1,
      callout: { id: calloutSeq++, text: "BILLIE JEAN GROOVE! 🕺" },
    });
    scheduleIdleReset(set, get, 4500, ["dance"]);
  },

  triggerModalSummon: (calloutText?: string) => {
    const state = get();
    if (state.soundEnabled) playMJEffect("unlock");
    set({
      mode: "pullUp",
      stageX: 0,
      lastActivityAt: Date.now(),
      pullSeq: state.pullSeq + 1,
      beatPulseCount: state.beatPulseCount + 1,
      callout: {
        id: calloutSeq++,
        text: calloutText ?? "PULL IT UP! HEE-HEE! ✨",
      },
    });
    scheduleIdleReset(set, get, 2100, ["pullUp"]);
  },

  triggerScrollMoonwalk: (deltaY: number) => {
    const now = Date.now();
    const state = get();
    const dir: 1 | -1 = deltaY >= 0 ? 1 : -1;
    const clampedSpeed = Math.min(3.5, Math.max(0.6, Math.abs(deltaY) / 25));

    // Glide horizontally across the full-width runway while moonwalking
    const step = Math.sign(deltaY) * Math.min(0.08, Math.abs(deltaY) * 0.0007);
    let nextStageX = state.stageX - step;
    if (nextStageX < -0.78) nextStageX = 0.78;
    if (nextStageX > 0.78) nextStageX = -0.78;

    // Don't interrupt an active secret choreography or dance
    if (SPECIAL_MODES.includes(state.mode) || state.mode === "dance") {
      set({ lastActivityAt: now, scrollDirection: dir, stageX: nextStageX });
      return;
    }

    set({
      mode: "moonwalk",
      stageX: nextStageX,
      scrollVelocity: clampedSpeed,
      scrollDirection: dir,
      lastScrollAt: now,
      lastActivityAt: now,
    });

    scheduleIdleReset(set, get, 550, ["moonwalk"]);
  },

  registerClick: () => {
    const now = Date.now();
    const state = get();
    const withinWindow = now - state.lastClickAt <= 1500;
    const nextStreak = withinWindow ? state.clickStreak + 1 : 1;

    if (state.soundEnabled) {
      playMJEffect(nextStreak >= 3 ? "dance" : "snap");
    }

    if (nextStreak >= 3) {
      set({
        clickStreak: nextStreak,
        lastClickAt: now,
        lastActivityAt: now,
        mode: "dance",
        beatPulseCount: state.beatPulseCount + 1,
        callout: { id: calloutSeq++, text: "SHAMONE! DANCE MODE!" },
      });
      scheduleIdleReset(set, get, 4500, ["dance"]);
    } else {
      set({
        clickStreak: nextStreak,
        lastClickAt: now,
        lastActivityAt: now,
        mode: state.mode === "impatient" ? "idle" : state.mode,
      });
    }
  },

  checkIdle: () => {
    const state = get();
    if (state.mode !== "idle") return;
    if (Date.now() - state.lastActivityAt >= 6000) {
      if (state.soundEnabled) {
        playMJEffect("impatient");
      }
      set({
        mode: "impatient",
        callout: { id: calloutSeq++, text: "TAP-TAP... HEE-HEE?" },
      });
    }
  },

  recordActivity: () => {
    const state = get();
    const now = Date.now();
    if (state.mode === "impatient") {
      set({ lastActivityAt: now, mode: "idle" });
    } else {
      set({ lastActivityAt: now });
    }
  },

  triggerDodge: (calloutText: string) => {
    const state = get();
    if (state.soundEnabled) {
      playMJEffect("dodge");
    }
    set({
      dodgeCount: state.dodgeCount + 1,
      lastActivityAt: Date.now(),
      mode: "dodge",
      callout: { id: calloutSeq++, text: calloutText },
    });
    scheduleIdleReset(set, get, 1100, ["dodge"]);
  },

  resetDodge: () => {
    set({ dodgeCount: 0 });
  },

  runSecretCommand: (raw: string) => {
    const normalized = raw.trim().toLowerCase();
    const state = get();

    if (normalized === "king" || normalized === "konami") {
      const allIds = CHOREOS.map((c) => c.id);
      if (state.soundEnabled) playMJEffect("unlock");
      set({
        unlockedChoreos: allIds,
        mode: "spin",
        lastActivityAt: Date.now(),
        beatPulseCount: state.beatPulseCount + 1,
        callout: { id: calloutSeq++, text: "KING OF POP! ALL UNLOCKED!" },
        choreoBanner: {
          id: bannerSeq++,
          titlePt: "Todas as 4 Coreografias Desbloqueadas!",
          titleEn: "All 4 Secret Choreographies Unlocked!",
          callout: "KING OF POP!",
        },
      });
      scheduleIdleReset(set, get, 5500, ["spin"]);
      return { matched: true, unlockedAll: true };
    }

    const found = CHOREOS.find(
      (c) => c.code === normalized || c.aliases.includes(normalized)
    );
    if (!found) {
      return { matched: false };
    }

    const nextUnlocked = state.unlockedChoreos.includes(found.id)
      ? state.unlockedChoreos
      : [...state.unlockedChoreos, found.id];

    if (state.soundEnabled) playMJEffect("unlock");

    set({
      unlockedChoreos: nextUnlocked,
      mode: found.mode,
      lastActivityAt: Date.now(),
      beatPulseCount: state.beatPulseCount + 1,
      callout: { id: calloutSeq++, text: found.callout },
      choreoBanner: {
        id: bannerSeq++,
        titlePt: found.titlePt,
        titleEn: found.titleEn,
        callout: found.callout,
      },
    });

    scheduleIdleReset(set, get, 5500, [found.mode]);
    return { matched: true, choreo: found };
  },

  playChoreo: (id: ChoreoId) => {
    const found = CHOREOS.find((c) => c.id === id);
    if (!found) return;
    const state = get();
    if (state.soundEnabled) playMJEffect("dance");
    set({
      mode: found.mode,
      lastActivityAt: Date.now(),
      beatPulseCount: state.beatPulseCount + 1,
      callout: { id: calloutSeq++, text: found.callout },
    });
    scheduleIdleReset(set, get, 5500, [found.mode]);
  },

  toggleSound: () => {
    const next = !get().soundEnabled;
    if (next) playMJEffect("snap");
    set({ soundEnabled: next });
  },

  toggleStageMinimized: () => {
    set((s) => ({ stageMinimized: !s.stageMinimized }));
  },

  clearChoreoBanner: () => {
    set({ choreoBanner: null });
  },

  triggerCallout: (text: string) => {
    set({ callout: { id: calloutSeq++, text } });
  },
}));
