"use client";

import { useEffect, useState } from "react";
import { useCockpit } from "./CockpitProvider";

const WAYPOINT_LABELS = [
  { threshold: 0, label: "LAUNCH" },
  { threshold: 0.16, label: "PROFILE" },
  { threshold: 0.34, label: "RNTBCI & RENAULT" },
  { threshold: 0.56, label: "PROJECTS" },
  { threshold: 0.78, label: "STACK" },
  { threshold: 0.92, label: "CONNECT" },
];

/**
 * Open-rail flying-car skyway visible on all viewports (mobile, tablet, desktop).
 * The hover-coupe flies from top to bottom along the S-curve slipstream on scroll.
 */
export function ScrollCarTrack() {
  const { reducedMotion } = useCockpit();
  const [progress, setProgress] = useState(0);
  const [isMoving, setIsMoving] = useState(false);

  useEffect(() => {
    let stopTimer: number | undefined;

    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0
          ? Math.min(Math.max(window.scrollY / docHeight, 0), 1)
          : 0;
      setProgress(pct);

      if (!reducedMotion) {
        setIsMoving(true);
        window.clearTimeout(stopTimer);
        stopTimer = window.setTimeout(() => setIsMoving(false), 180);
      }
    };

    const raf = requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(stopTimer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [reducedMotion]);

  const activeZone =
    [...WAYPOINT_LABELS].reverse().find((w) => progress >= w.threshold)?.label ??
    "LAUNCH";

  const swayX = reducedMotion ? 0 : Math.sin(progress * Math.PI * 4) * 7;
  const bankDeg = reducedMotion ? 0 : Math.cos(progress * Math.PI * 4) * 14;
  const topPercent = 12 + progress * 78;
  const pctRounded = Math.round(progress * 100);

  return (
    <aside
      aria-hidden="true"
      className="pointer-events-none fixed right-1 top-0 bottom-0 z-40 w-9 sm:right-2.5 sm:w-12 lg:right-4 lg:w-14"
    >
      {/* Vertical Aerial Slipstream Path */}
      <svg
        viewBox="0 0 56 1000"
        preserveAspectRatio="none"
        className="h-full w-full opacity-90"
      >
        <defs>
          <linearGradient id="skyway-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FF6B42" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#2DD4BF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#E5C07B" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <path
          d="M 28 80 C 38 230, 18 370, 28 500 C 38 660, 18 800, 28 940"
          fill="none"
          stroke="rgba(45, 212, 191, 0.1)"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M 28 80 C 38 230, 18 370, 28 500 C 38 660, 18 800, 28 940"
          fill="none"
          stroke="url(#skyway-grad)"
          strokeWidth="1.8"
          strokeDasharray="5 9"
        />
      </svg>

      {/* Flying Hover-Coupe Sprite */}
      <div
        style={{
          top: `${topPercent}%`,
          transform: `translate(-50%, -50%) translateX(${swayX.toFixed(1)}px) rotate(${bankDeg.toFixed(1)}deg)`,
        }}
        className="absolute left-1/2 transition-transform duration-100 ease-out"
      >
        {/* Callout pill: compact % on phone, full % + zone on sm+ */}
        <div className="absolute right-7 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-[#2DD4BF]/35 bg-[#121216]/95 px-2 py-0.5 font-mono-tabular text-[9px] tracking-wider text-[#A1A1AA] shadow-lg sm:right-10 sm:px-2.5 sm:text-[10px]">
          <span className="text-[#2DD4BF]">{pctRounded}%</span>
          <span className="hidden sm:inline"> · {activeZone}</span>
        </div>

        <div
          className={`scale-[0.72] sm:scale-90 lg:scale-100 ${
            reducedMotion ? "" : "flying-craft-hover"
          }`}
        >
          <svg
            width="42"
            height="68"
            viewBox="0 0 42 68"
            className="overflow-visible drop-shadow-[0_10px_20px_rgba(45,212,191,0.28)]"
          >
            <defs>
              <linearGradient id="thruster-jet" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#FF6B42" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#E5C07B" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#FF6B42" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="scanner-beam" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="repulsor-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0" />
              </radialGradient>
            </defs>

            {!reducedMotion && (
              <g opacity={isMoving ? 0.95 : 0.5}>
                <polygon points="12,56 5,88 18,88 16,56" fill="url(#scanner-beam)" />
                <polygon points="26,56 24,88 37,88 30,56" fill="url(#scanner-beam)" />
              </g>
            )}

            {!reducedMotion && (
              <g>
                <polygon
                  points={`14,12 18,12 16,${isMoving ? -14 : -3}`}
                  fill="url(#thruster-jet)"
                />
                <polygon
                  points={`24,12 28,12 26,${isMoving ? -14 : -3}`}
                  fill="url(#thruster-jet)"
                />
              </g>
            )}

            <circle cx="6" cy="20" r="5.5" fill="url(#repulsor-glow)" />
            <circle cx="36" cy="20" r="5.5" fill="url(#repulsor-glow)" />
            <circle cx="7" cy="46" r="5" fill="url(#repulsor-glow)" />
            <circle cx="35" cy="46" r="5" fill="url(#repulsor-glow)" />

            <path
              d="M 10 18 L 3 24 L 4 36 L 10 38 Z"
              fill="#18181F"
              stroke="#2DD4BF"
              strokeWidth="1.1"
            />
            <path
              d="M 32 18 L 39 24 L 38 36 L 32 38 Z"
              fill="#18181F"
              stroke="#2DD4BF"
              strokeWidth="1.1"
            />
            <path
              d="M 11 40 L 5 45 L 6 52 L 12 51 Z"
              fill="#18181F"
              stroke="#2DD4BF"
              strokeWidth="1"
            />
            <path
              d="M 31 40 L 37 45 L 36 52 L 30 51 Z"
              fill="#18181F"
              stroke="#2DD4BF"
              strokeWidth="1"
            />

            <path
              d="M 14 11 L 28 11 L 32 22 L 31 48 L 25 58 L 17 58 L 11 48 L 10 22 Z"
              fill="#121216"
              stroke="#FF6B42"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />

            <path
              d="M 16 20 L 26 20 L 28 33 L 24 44 L 18 44 L 14 33 Z"
              fill="#09090B"
              stroke="#2DD4BF"
              strokeWidth="1.1"
            />
            <line
              x1="21"
              y1="22"
              x2="21"
              y2="42"
              stroke="#2DD4BF"
              strokeOpacity="0.45"
              strokeWidth="1"
            />

            <line
              x1="14"
              y1="13"
              x2="28"
              y2="13"
              stroke="#FF6B42"
              strokeWidth={isMoving ? "2" : "3"}
              strokeLinecap="round"
            />

            <line
              x1="13"
              y1="54"
              x2="18"
              y2="56"
              stroke="#2DD4BF"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="29"
              y1="54"
              x2="24"
              y2="56"
              stroke="#2DD4BF"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </aside>
  );
}
