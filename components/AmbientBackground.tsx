"use client";

import { useEffect, useRef, useState } from "react";
import { useCockpit } from "./CockpitProvider";

/**
 * Full-site animated background layer:
 * 1. Smooth CSS-animated Racing Papaya & Glacier Teal studio light orbs.
 * 2. Lightweight Canvas 2D aerodynamic wind-tunnel streamlines & drifting
 *    telemetry particles capped at <= 30fps (disabled on mobile/reduced-motion).
 */
export function AmbientBackground() {
  const { reducedMotion } = useCockpit();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [enableCanvas, setEnableCanvas] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      const t = window.setTimeout(() => setEnableCanvas(false), 0);
      return () => window.clearTimeout(t);
    }

    const check = () => {
      const saveData = Boolean(
        (navigator as Navigator & { connection?: { saveData?: boolean } })
          .connection?.saveData
      );
      setEnableCanvas(!saveData);
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let idleId = 0;
    let rafId = 0;

    const scheduleStart = () => {
      if (typeof win.requestIdleCallback === "function") {
        idleId = win.requestIdleCallback(check, { timeout: 900 });
      } else {
        rafId = requestAnimationFrame(check);
      }
    };

    if (document.readyState === "complete") {
      scheduleStart();
    } else {
      window.addEventListener("load", scheduleStart, { once: true });
    }

    return () => {
      window.removeEventListener("load", scheduleStart);
      if (idleId) win.cancelIdleCallback?.(idleId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!enableCanvas || reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let lastTime = 0;
    let phase = 0;
    let scrollFactor = 0;
    let viewW = 0;
    let viewH = 0;

    const particles = Array.from({ length: 24 }, (_, i) => ({
      x: ((i * 137) % 100) / 100,
      y: ((i * 73) % 100) / 100,
      speed: 0.0005 + (i % 5) * 0.00025,
      size: 1 + (i % 3) * 0.65,
      teal: i % 2 === 0,
    }));

    const resize = () => {
      viewW = window.innerWidth;
      viewH = window.innerHeight;
      const dpr = viewW < 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(viewW * dpr));
      canvas.height = Math.max(1, Math.floor(viewH * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onScroll = () => {
      scrollFactor = window.scrollY * 0.0015;
    };

    resize();
    onScroll();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });

    const draw = (timestamp: number) => {
      rafId = requestAnimationFrame(draw);
      if (document.hidden) return;
      const frameInterval = viewW < 768 ? 50 : 34;
      if (timestamp - lastTime < frameInterval) return;
      lastTime = timestamp;

      const w = viewW;
      const h = viewH;
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);

      // 1. Flowing aerodynamic wind-tunnel streamlines
      const streams = [
        { yRatio: 0.24, amp: 24, freq: 0.0045, speed: 1, color: "rgba(45, 212, 191, 0.10)" },
        { yRatio: 0.42, amp: 32, freq: 0.0038, speed: 0.75, color: "rgba(255, 107, 66, 0.09)" },
        { yRatio: 0.64, amp: 22, freq: 0.005, speed: -0.9, color: "rgba(45, 212, 191, 0.08)" },
        { yRatio: 0.82, amp: 18, freq: 0.0042, speed: 0.65, color: "rgba(229, 192, 123, 0.07)" },
      ];

      const step = w < 768 ? 32 : 16;
      for (const s of streams) {
        ctx.beginPath();
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 1.2;
        const baseY = h * s.yRatio;
        for (let x = 0; x <= w; x += step) {
          const y =
            baseY +
            Math.sin(x * s.freq + phase * s.speed + scrollFactor) * s.amp +
            Math.cos(x * 0.002 - phase * 0.6) * 10;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // 2. Drifting micro telemetry nodes
      const activeCount = w < 768 ? 14 : particles.length;
      for (let i = 0; i < activeCount; i++) {
        const p = particles[i];
        p.x += p.speed;
        if (p.x > 1.02) p.x = -0.02;
        const px = p.x * w;
        const py =
          ((p.y * h + Math.sin(phase + p.x * 6) * 14 - scrollFactor * 30) % h + h) %
          h;

        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.teal
          ? "rgba(45, 212, 191, 0.28)"
          : "rgba(255, 107, 66, 0.26)";
        ctx.fill();
      }

      phase += w < 768 ? 0.04 : 0.028;
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, [enableCanvas, reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Pre-feathered Studio Light Orbs (zero expensive CSS blur filter) */}
      <div
        className="ambient-orb-papaya absolute -left-32 top-16 h-[440px] w-[440px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,107,66,0.14) 0%, rgba(255,107,66,0) 70%)",
        }}
      />
      <div
        className="ambient-orb-teal absolute -right-24 top-1/3 h-[480px] w-[480px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(45,212,191,0.12) 0%, rgba(45,212,191,0) 70%)",
        }}
      />
      <div
        className="ambient-orb-champagne absolute bottom-0 left-1/3 h-[380px] w-[380px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(229,192,123,0.08) 0%, rgba(229,192,123,0) 70%)",
        }}
      />

      {/* Subtle flowing wind-tunnel streamlines + telemetry particles */}
      {enableCanvas && !reducedMotion && (
        <canvas ref={canvasRef} className="h-full w-full" />
      )}
    </div>
  );
}
