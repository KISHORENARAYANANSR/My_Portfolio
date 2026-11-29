"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { siteContent, type ProjectItem } from "@/data/content";
import { useCockpit } from "./CockpitProvider";

const ProjectModal = dynamic(
  () => import("./ProjectModal").then((mod) => mod.ProjectModal),
  { ssr: false }
);

const CATEGORIES = [
  "All",
  "Vehicle Bus & IDS",
  "EV Diagnostics",
  "Computer Vision & LLM",
  "V2V Safety",
];

export function ProjectsSection() {
  const { reducedMotion } = useCockpit();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const tabsRef = useRef<HTMLDivElement>(null);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number }>({
    left: 6,
    width: 44,
  });

  useEffect(() => {
    if (selectedCategory === "All") return;
    const container = tabsRef.current;
    if (!container) return;
    const activeBtn = container.querySelector<HTMLButtonElement>(
      `[data-cat="${selectedCategory}"]`
    );
    if (!activeBtn) return;

    const raf = requestAnimationFrame(() => {
      setPillStyle({
        left: activeBtn.offsetLeft,
        width: activeBtn.offsetWidth,
      });
    });
    return () => cancelAnimationFrame(raf);
  }, [selectedCategory]);

  const visibleProjects =
    selectedCategory === "All"
      ? siteContent.projects
      : siteContent.projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-white/[0.08] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 pr-12 sm:px-8 sm:pr-16 lg:pr-20">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#FF6B42]">
              03 · ENGINEERING BUILDS
            </span>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl"
            >
              Featured Projects
            </h2>
          </div>

          {/* Smooth sliding category toggle */}
          <div
            ref={tabsRef}
            role="group"
            aria-label="Filter projects by domain"
            className="relative flex flex-wrap gap-1.5 rounded-2xl border border-[#2DD4BF]/25 bg-[#121216] p-1.5"
          >
            <span
              aria-hidden="true"
              style={{
                transform: `translateX(${pillStyle.left}px)`,
                width: `${pillStyle.width}px`,
              }}
              className={`pointer-events-none absolute top-1.5 bottom-1.5 left-0 rounded-xl bg-[#FF6B42] shadow-[0_0_16px_rgba(255,107,66,0.35)] ${
                reducedMotion
                  ? ""
                  : "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              }`}
            />
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  data-cat={cat}
                  type="button"
                  onClick={(e) => {
                    setPillStyle({
                      left: e.currentTarget.offsetLeft,
                      width: e.currentTarget.offsetWidth,
                    });
                    setSelectedCategory(cat);
                  }}
                  aria-pressed={isActive}
                  className={`relative z-10 min-h-[36px] rounded-xl px-3.5 py-1 text-xs font-semibold transition-colors duration-200 ${
                    isActive
                      ? "text-[#09090B]"
                      : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleProjects.map((project, idx) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className={`${
                idx % 2 === 0 ? "studio-card-orange" : "studio-card-teal"
              } flex cursor-pointer flex-col justify-between rounded-3xl p-7`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tabular text-[11px] uppercase tracking-[0.15em] text-[#2DD4BF]">
                    {project.code}
                  </span>
                  <span className="rounded-full border border-[#E5C07B]/35 bg-[#E5C07B]/10 px-3 py-0.5 font-mono-tabular text-[11px] text-[#E5C07B]">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-[#FAFAFA] sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {project.problem}
                </p>

                <dl className="mt-5 grid grid-cols-3 gap-2.5 border-y border-white/10 py-4">
                  {project.metrics.map((mItem) => (
                    <div key={mItem.label}>
                      <dt className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                        {mItem.label}
                      </dt>
                      <dd className="mt-1 font-mono-tabular text-sm font-semibold text-[#FAFAFA]">
                        {mItem.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-[#2DD4BF]/25 bg-white/[0.03] px-2.5 py-1 font-mono-tabular text-[11px] text-[#FAFAFA]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="text-xs text-[#A1A1AA]">{project.role}</span>
                <div className="flex flex-wrap items-center gap-2">
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Live demo for ${project.title}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#FF6B42]/45 bg-[#FF6B42]/10 px-3.5 py-2 font-mono-tabular text-xs font-semibold text-[#FF6B42] transition-all hover:bg-[#FF6B42] hover:text-[#09090B]"
                    >
                      <span>LIVE DEMO</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`GitHub repository for ${project.title}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 font-mono-tabular text-xs font-semibold text-[#FAFAFA] transition-all hover:border-[#2DD4BF] hover:text-[#2DD4BF]"
                    >
                      <span>GITHUB</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(project);
                    }}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#2DD4BF]/35 bg-white/[0.05] px-4 py-2 font-mono-tabular text-xs font-semibold text-[#FAFAFA] transition-all hover:border-[#FF6B42] hover:bg-[#FF6B42] hover:text-[#09090B]"
                  >
                    <span>INSPECT ARCHITECTURE</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        reducedMotion={reducedMotion}
      />
    </section>
  );
}
