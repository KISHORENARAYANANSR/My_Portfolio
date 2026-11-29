import { Cloud, Code2, Cpu, Eye, Layers, Wrench } from "lucide-react";
import { siteContent } from "@/data/content";

const ICONS: Record<string, typeof Cpu> = {
  programming: Code2,
  "ai-cv": Eye,
  "edge-deploy": Layers,
  "embedded-auto": Cpu,
  "iot-cloud": Cloud,
  tools: Wrench,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-white/[0.08] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 pr-12 sm:px-8 sm:pr-16 lg:pr-20">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#2DD4BF]">
              04 · TECHNICAL STACK
            </span>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl"
            >
              Skills &amp; Tooling
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#A1A1AA]">
            End-to-end engineering capabilities from bare-metal MCUs and PLC
            fieldbuses to TensorRT edge deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteContent.skills.map((group, idx) => {
            const Icon = ICONS[group.id] ?? Cpu;
            const isOrange = idx % 2 === 0;
            return (
              <div
                key={group.id}
                className={`${
                  isOrange ? "studio-card-orange" : "studio-card-teal"
                } rounded-3xl p-6 sm:p-7`}
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] ${
                        isOrange ? "text-[#FF6B42]" : "text-[#2DD4BF]"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#FAFAFA]">
                      {group.title}
                    </h3>
                  </div>
                  <span className="font-mono-tabular text-xs text-[#A1A1AA]">
                    {group.code}
                  </span>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {group.items.map((skill, sIdx) => (
                    <li
                      key={skill}
                      className={`${
                        (idx + sIdx) % 2 === 0
                          ? "studio-box-orange hover:text-[#FF6B42]"
                          : "studio-box-teal hover:text-[#2DD4BF]"
                      } rounded-full bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#FAFAFA]`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
