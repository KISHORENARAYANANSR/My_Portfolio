"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { LazyMotion, domAnimation, m, AnimatePresence } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import type { ProjectItem } from "@/data/content";
import { useCockpit } from "./CockpitProvider";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  reducedMotion: boolean;
}

export function ProjectModal({
  project,
  onClose,
  reducedMotion,
}: ProjectModalProps) {
  const { pauseSmoothScroll } = useCockpit();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const prevFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    pauseSmoothScroll(true);
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      pauseSmoothScroll(false);
      prevFocused?.focus();
    };
  }, [onClose, pauseSmoothScroll, project]);

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <LazyMotion features={domAnimation}>
      <AnimatePresence>
        {project && (
          <m.div
            key={project.id}
            data-lenis-prevent
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.18 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#09090B]/88 p-4 pt-20 pb-6 backdrop-blur-md sm:p-8 sm:pt-20"
            onClick={onClose}
          >
            <m.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              data-lenis-prevent
              initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: reducedMotion ? 0 : 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="modal-scroll max-h-[82vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-3xl border border-[#FF6B42]/45 bg-[#121216] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.88),0_0_40px_rgba(255,107,66,0.14)] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <span className="font-mono-tabular text-xs uppercase tracking-[0.16em] text-[#2DD4BF]">
                    {project.code}
                  </span>
                  <h3
                    id="modal-project-title"
                    className="mt-1.5 font-display text-xl font-bold text-[#FAFAFA] sm:text-2xl"
                  >
                    {project.title}
                  </h3>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="studio-box-orange inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white/[0.04] text-[#A1A1AA] hover:text-[#FF6B42]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5">
                <h4 className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[#FF6B42]">
                  Implementation Details
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#FAFAFA]/90">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2DD4BF]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {project.metrics.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={`${
                      idx % 2 === 0 ? "studio-box-orange" : "studio-box-teal"
                    } rounded-2xl bg-white/[0.03] p-3.5`}
                  >
                    <div className="font-mono-tabular text-[11px] text-[#A1A1AA]">
                      {metric.label}
                    </div>
                    <div className="mt-1 font-mono-tabular text-lg font-bold text-[#E5C07B]">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <h4 className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[#2DD4BF]">
                  Signal &amp; Compute Pipeline
                </h4>
                <div className="studio-box-teal mt-2 overflow-x-auto rounded-2xl bg-[#09090B] p-4">
                  <svg
                    viewBox="0 0 720 150"
                    className="h-auto w-full min-w-[540px]"
                    role="img"
                    aria-label={`${project.title} architecture diagram`}
                  >
                    {project.architecture.nodes.map((node, index) => {
                      const x = 16 + index * 178;
                      const y = 32;
                      const strokeColor =
                        node.layer === "bus"
                          ? "#FF6B42"
                          : node.layer === "compute"
                          ? "#2DD4BF"
                          : "#E5C07B";
                      return (
                        <g key={node.id}>
                          <rect
                            x={x}
                            y={y}
                            width="148"
                            height="84"
                            rx="12"
                            fill="#121216"
                            stroke={strokeColor}
                            strokeOpacity="0.75"
                            strokeWidth="1.5"
                          />
                          <text
                            x={x + 12}
                            y={y + 24}
                            fill={strokeColor}
                            fontSize="10"
                            className="font-mono-tabular"
                          >
                            {`0${index + 1} · ${node.layer.toUpperCase()}`}
                          </text>
                          <text
                            x={x + 12}
                            y={y + 46}
                            fill="#FAFAFA"
                            fontSize="12"
                            fontWeight="600"
                          >
                            {node.label}
                          </text>
                          <text
                            x={x + 12}
                            y={y + 66}
                            fill="#A1A1AA"
                            fontSize="10"
                          >
                            {node.sublabel}
                          </text>
                          {index < project.architecture.nodes.length - 1 && (
                            <g>
                              <line
                                x1={x + 148}
                                y1={y + 42}
                                x2={x + 174}
                                y2={y + 42}
                                stroke="rgba(255,255,255,0.12)"
                                strokeWidth="2"
                              />
                              <line
                                x1={x + 148}
                                y1={y + 42}
                                x2={x + 174}
                                y2={y + 42}
                                stroke="#2DD4BF"
                                strokeWidth="2"
                                className="signal-line"
                              />
                              <polygon
                                points={`${x + 178},${y + 42} ${x + 170},${y + 37} ${x + 170},${y + 47}`}
                                fill="#FF6B42"
                              />
                            </g>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>

              {(project.links.demo || project.links.github) && (
                <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="studio-box-teal inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#2DD4BF]/12 px-5 py-2 text-sm font-semibold text-[#2DD4BF] hover:bg-[#2DD4BF] hover:text-[#09090B]"
                    >
                      <span>Open Live Demo</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="studio-box-orange inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white/[0.04] px-5 py-2 text-sm text-[#FAFAFA] hover:text-[#FF6B42]"
                    >
                      <span>
                        {project.links.github.length > "https://github.com/KISHORENARAYANANSR".length
                          ? "View GitHub Repository"
                          : "View GitHub Profile"}
                      </span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </LazyMotion>,
    document.body
  );
}
