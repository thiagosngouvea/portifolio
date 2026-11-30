"use client";

import { useEffect } from "react";
import { mjPointer } from "@/lib/mjPointer";
import { CHOREOS, useMJStore } from "@/store/useMJStore";

const SECRET_WORDS = [
  "king",
  ...CHOREOS.flatMap((c) => [c.code, ...c.aliases]),
];

const KONAMI_SEQ = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export function useMJInteractions() {
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let lastMoveStamp = 0;
    let charBuffer = "";
    let konamiIdx = 0;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      if (Math.abs(delta) >= 2) {
        useMJStore.getState().triggerScrollMoonwalk(delta);
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) >= 4) {
        useMJStore.getState().triggerScrollMoonwalk(e.deltaY);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (window.innerWidth > 0 && window.innerHeight > 0) {
        mjPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        mjPointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
        mjPointer.active = true;
      }

      const now = Date.now();
      if (now - lastMoveStamp > 250) {
        lastMoveStamp = now;
        useMJStore.getState().recordActivity();
      }
    };

    const handlePointerLeave = () => {
      mjPointer.active = false;
    };

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-no-mj-click="true"]')) return;
      useMJStore.getState().registerClick();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const active = document.activeElement as HTMLElement | null;
      const tag = active?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        active?.isContentEditable
      ) {
        return;
      }

      useMJStore.getState().recordActivity();

      // Check Konami code
      const expected = KONAMI_SEQ[konamiIdx];
      if (e.key === expected || e.key.toLowerCase() === expected) {
        konamiIdx += 1;
        if (konamiIdx === KONAMI_SEQ.length) {
          konamiIdx = 0;
          useMJStore.getState().runSecretCommand("konami");
          return;
        }
      } else {
        konamiIdx = e.key === KONAMI_SEQ[0] ? 1 : 0;
      }

      // Rolling character buffer for secret words
      if (e.key.length === 1 && /^[a-zA-Z]$/.test(e.key)) {
        charBuffer = (charBuffer + e.key.toLowerCase()).slice(-18);
        const match = SECRET_WORDS.find((word) => charBuffer.endsWith(word));
        if (match) {
          charBuffer = "";
          useMJStore.getState().runSecretCommand(match);
        }
      }
    };

    const idleInterval = window.setInterval(() => {
      useMJStore.getState().checkIdle();
    }, 1000);

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearInterval(idleInterval);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);
}
