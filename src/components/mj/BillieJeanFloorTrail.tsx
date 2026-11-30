"use client";

import React, { useEffect, useRef } from "react";
import { useMJStore } from "@/store/useMJStore";

interface LitTile {
  intensity: number;
  hue: "gold" | "ivory" | "crimson";
}

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

const TILE_SIZE = 56;

export function BillieJeanFloorTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = mediaQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const tiles = new Map<string, LitTile>();
    const particles: SparkleParticle[] = [];
    let rafId = 0;
    let beatTimer = 0;

    const lightTile = (
      col: number,
      row: number,
      intensity: number,
      hue: LitTile["hue"]
    ) => {
      if (col < 0 || row < 0) return;
      const key = `${col},${row}`;
      const existing = tiles.get(key);
      if (!existing || existing.intensity < intensity) {
        tiles.set(key, { intensity, hue });
      }
    };

    const spawnSparkles = (x: number, y: number, count: number, crimson = false) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.7 + Math.random() * 2.2;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          life: 0,
          maxLife: 28 + Math.random() * 24,
          size: 1.5 + Math.random() * 2.3,
          color: crimson
            ? "#fb7185"
            : i % 3 === 0
              ? "#fffbeb"
              : "#f5c542",
        });
      }
      if (particles.length > 140) {
        particles.splice(0, particles.length - 140);
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e: MouseEvent) => {
      const col = Math.floor(e.clientX / TILE_SIZE);
      const row = Math.floor(e.clientY / TILE_SIZE);
      const mode = useMJStore.getState().mode;
      const isThriller = mode === "thriller";
      lightTile(col, row, 1, isThriller ? "crimson" : "gold");
      lightTile(col - 1, row, 0.35, "ivory");
      lightTile(col + 1, row, 0.35, "ivory");
      lightTile(col, row - 1, 0.35, isThriller ? "crimson" : "gold");
      lightTile(col, row + 1, 0.35, isThriller ? "crimson" : "gold");

      if (!reduceMotion && Math.random() < 0.35) {
        spawnSparkles(e.clientX, e.clientY, 1, isThriller);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const col = Math.floor(e.clientX / TILE_SIZE);
      const row = Math.floor(e.clientY / TILE_SIZE);
      const mode = useMJStore.getState().mode;
      const isThriller = mode === "thriller";
      const mainHue: LitTile["hue"] = isThriller ? "crimson" : "gold";

      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          const dist = Math.abs(dx) + Math.abs(dy);
          lightTile(
            col + dx,
            row + dy,
            dist === 0 ? 1 : dist === 1 ? 0.72 : 0.42,
            dist === 0 ? "ivory" : mainHue
          );
        }
      }

      if (!reduceMotion) {
        spawnSparkles(e.clientX, e.clientY, 8, isThriller);
      }
    };

    const renderFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      // Soft top concert spotlight wash
      const topSpot = ctx.createRadialGradient(
        width * 0.5,
        -height * 0.1,
        20,
        width * 0.5,
        height * 0.15,
        Math.max(width, height) * 0.75
      );
      topSpot.addColorStop(0, "rgba(245, 197, 66, 0.08)");
      topSpot.addColorStop(0.5, "rgba(225, 29, 72, 0.03)");
      topSpot.addColorStop(1, "rgba(7, 6, 11, 0)");
      ctx.fillStyle = topSpot;
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural Billie Jean grid lines
      const cols = Math.ceil(width / TILE_SIZE);
      const rows = Math.ceil(height / TILE_SIZE);

      ctx.strokeStyle = "rgba(245, 197, 66, 0.04)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let c = 0; c <= cols; c++) {
        const x = c * TILE_SIZE;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let r = 0; r <= rows; r++) {
        const y = r * TILE_SIZE;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Ambient beat floor tiles during energetic MJ modes
      const mode = useMJStore.getState().mode;
      if (
        animate &&
        (mode === "dance" ||
          mode === "spin" ||
          mode === "toeStand" ||
          mode === "thriller")
      ) {
        beatTimer += 1;
        if (beatTimer % 10 === 0) {
          const randCol = Math.floor(Math.random() * cols);
          const randRow = Math.floor(Math.random() * rows);
          lightTile(
            randCol,
            randRow,
            0.78,
            mode === "thriller" ? "crimson" : randCol % 2 === 0 ? "gold" : "ivory"
          );
        }
      }

      // Draw & decay illuminated sidewalk tiles
      tiles.forEach((tile, key) => {
        const [colStr, rowStr] = key.split(",");
        const x = Number(colStr) * TILE_SIZE;
        const y = Number(rowStr) * TILE_SIZE;
        const alpha = Math.max(0, Math.min(1, tile.intensity));

        const fillRgb =
          tile.hue === "crimson"
            ? `rgba(225, 29, 72, ${alpha * 0.24})`
            : tile.hue === "ivory"
              ? `rgba(255, 251, 235, ${alpha * 0.24})`
              : `rgba(245, 197, 66, ${alpha * 0.26})`;

        const borderRgb =
          tile.hue === "crimson"
            ? `rgba(251, 113, 133, ${alpha * 0.65})`
            : tile.hue === "ivory"
              ? `rgba(254, 243, 199, ${alpha * 0.65})`
              : `rgba(245, 197, 66, ${alpha * 0.72})`;

        ctx.fillStyle = fillRgb;
        ctx.fillRect(x + 2, y + 2, TILE_SIZE - 4, TILE_SIZE - 4);

        ctx.strokeStyle = borderRgb;
        ctx.lineWidth = 1.4;
        ctx.strokeRect(x + 2, y + 2, TILE_SIZE - 4, TILE_SIZE - 4);

        if (animate) {
          tile.intensity -= 0.022;
          if (tile.intensity <= 0.01) {
            tiles.delete(key);
          }
        }
      });

      // Draw sparkle particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        if (animate) {
          p.x += p.vx;
          p.y += p.vy;
          p.life += 1;
        }
        const progress = p.life / p.maxLife;
        if (progress >= 1) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = 1 - progress;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      renderFrame(true);
      rafId = window.requestAnimationFrame(tick);
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
      window.cancelAnimationFrame(rafId);
      if (reduceMotion) {
        renderFrame(false);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    if (reduceMotion) {
      renderFrame(false);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("pointerdown", onPointerDown);
    mediaQuery.addEventListener("change", onMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("pointerdown", onPointerDown);
      mediaQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none"
    />
  );
}
