"use client";

import React, { useEffect, useRef } from "react";

interface CyberCanvasProps {
  matrixBurst?: boolean;
}

interface NodePoint {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  radius: number;
  hue: "cyan" | "emerald" | "violet";
}

interface DataPacket {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
}

export function CyberCanvas({ matrixBurst = false }: CyberCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstRef = useRef<boolean>(matrixBurst);

  useEffect(() => {
    burstRef.current = matrixBurst;
  }, [matrixBurst]);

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

    const mouse = { x: -9999, y: -9999, active: false };
    let rafId = 0;
    let gridOffset = 0;

    const nodeCount = Math.min(72, Math.max(36, Math.floor((width * height) / 22000)));
    const hues: NodePoint["hue"][] = ["cyan", "emerald", "violet"];

    const nodes: NodePoint[] = Array.from({ length: nodeCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: 0.4 + Math.random() * 0.8,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: 1.4 + Math.random() * 1.8,
      hue: hues[i % hues.length],
    }));

    const packets: DataPacket[] = Array.from({ length: 10 }, () => ({
      fromIdx: Math.floor(Math.random() * nodeCount),
      toIdx: Math.floor(Math.random() * nodeCount),
      progress: Math.random(),
      speed: 0.012 + Math.random() * 0.018,
    }));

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

    const getHueRgba = (hue: NodePoint["hue"], alpha: number) => {
      if (hue === "emerald") return `rgba(16, 255, 136, ${alpha})`;
      if (hue === "violet") return `rgba(168, 85, 247, ${alpha})`;
      return `rgba(0, 240, 255, ${alpha})`;
    };

    const drawPerspectiveFloor = (isBurst: boolean) => {
      const horizonY = height * 0.72;
      const bottomY = height + 10;
      const centerX = width * 0.5;
      const gridAlpha = isBurst ? 0.16 : 0.07;

      ctx.save();
      ctx.strokeStyle = isBurst
        ? `rgba(16, 255, 136, ${gridAlpha})`
        : `rgba(0, 240, 255, ${gridAlpha})`;
      ctx.lineWidth = 1;

      // Vertical radiating perspective lines
      const cols = 14;
      for (let i = -cols; i <= cols; i++) {
        const topX = centerX + i * (width / 28);
        const bottomX = centerX + i * (width / 7.5);
        ctx.beginPath();
        ctx.moveTo(topX, horizonY);
        ctx.lineTo(bottomX, bottomY);
        ctx.stroke();
      }

      // Horizontal moving perspective lines
      const rows = 9;
      for (let r = 0; r < rows; r++) {
        const t = ((r / rows) + (gridOffset % 1) / rows) % 1;
        const eased = t * t;
        const y = horizonY + eased * (bottomY - horizonY);
        ctx.globalAlpha = eased * 0.85;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Soft horizon fade mask
      const grad = ctx.createLinearGradient(0, horizonY - 20, 0, horizonY + 80);
      grad.addColorStop(0, "rgba(5, 7, 13, 0.95)");
      grad.addColorStop(1, "rgba(5, 7, 13, 0)");
      ctx.globalAlpha = 1;
      ctx.fillStyle = grad;
      ctx.fillRect(0, horizonY - 20, width, 100);
      ctx.restore();
    };

    const renderFrame = (animate: boolean) => {
      const isBurst = burstRef.current;
      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric radial glows
      const bgGlow = ctx.createRadialGradient(
        width * 0.22,
        height * 0.18,
        0,
        width * 0.22,
        height * 0.18,
        Math.max(width, height) * 0.55
      );
      bgGlow.addColorStop(0, isBurst ? "rgba(16, 255, 136, 0.08)" : "rgba(0, 240, 255, 0.055)");
      bgGlow.addColorStop(1, "rgba(5, 7, 13, 0)");
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, width, height);

      drawPerspectiveFloor(isBurst);

      const speedMult = isBurst ? 2.6 : 1;
      if (animate) {
        gridOffset += 0.012 * speedMult;
      }

      const connectionDist = Math.min(165, width * 0.16);

      // Update positions
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (animate) {
          n.x += n.vx * n.z * speedMult;
          n.y += n.vy * n.z * speedMult;

          if (n.x < -20) n.x = width + 20;
          if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          if (n.y > height + 20) n.y = -20;

          if (mouse.active) {
            const dx = mouse.x - n.x;
            const dy = mouse.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && dist < 180) {
              const force = (180 - dist) / 180;
              n.x -= (dx / dist) * force * 0.9;
              n.y -= (dy / dist) * force * 0.9;
            }
          }
        }
      }

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < connectionDist) {
            const alpha = (1 - dist / connectionDist) * (isBurst ? 0.38 : 0.22);
            ctx.strokeStyle = isBurst
              ? `rgba(16, 255, 136, ${alpha})`
              : `rgba(0, 240, 255, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Interactive cursor link halo
        if (mouse.active) {
          const mdx = mouse.x - a.x;
          const mdy = mouse.y - a.y;
          const mdist = Math.hypot(mdx, mdy);
          if (mdist < 190) {
            const alpha = (1 - mdist / 190) * 0.4;
            ctx.strokeStyle = `rgba(168, 85, 247, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // Draw luminous data packets traveling along node edges
      if (animate) {
        for (let p = 0; p < packets.length; p++) {
          const pkt = packets[p];
          pkt.progress += pkt.speed * (isBurst ? 2.2 : 1);
          if (pkt.progress >= 1) {
            pkt.progress = 0;
            pkt.fromIdx = pkt.toIdx;
            pkt.toIdx = Math.floor(Math.random() * nodes.length);
          }
          const from = nodes[pkt.fromIdx];
          const to = nodes[pkt.toIdx];
          if (!from || !to) continue;
          const dist = Math.hypot(to.x - from.x, to.y - from.y);
          if (dist < connectionDist * 1.6) {
            const px = from.x + (to.x - from.x) * pkt.progress;
            const py = from.y + (to.y - from.y) * pkt.progress;
            ctx.fillStyle = isBurst ? "#10ff88" : "#00f0ff";
            ctx.beginPath();
            ctx.arc(px, py, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Draw constellation nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const r = n.radius * n.z;
        ctx.fillStyle = getHueRgba(isBurst ? "emerald" : n.hue, 0.78);
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      renderFrame(true);
      rafId = window.requestAnimationFrame(tick);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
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
    window.addEventListener("mouseleave", onMouseLeave);
    mediaQuery.addEventListener("change", onMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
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
