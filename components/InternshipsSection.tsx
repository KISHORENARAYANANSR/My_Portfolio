import Image from "next/image";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { siteContent, withBasePath } from "@/data/content";

export function InternshipsSection() {
  return (
    <section
      id="internships"
      aria-labelledby="internships-heading"
      className="relative overflow-hidden border-b border-white/[0.08] py-20 sm:py-28"
    >
      {/* Subtle automotive wind-tunnel & track backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src={withBasePath("/images/track-flow-bg.webp")}
          alt=""
          fill
          loading="lazy"
          quality={65}
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #09090B 0%, rgba(9,9,11,0.75) 50%, #09090B 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 pr-12 sm:px-8 sm:pr-16 lg:pr-20">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#2DD4BF]">
              02 · INDUSTRY EXPERIENCE
            </span>
            <h2
              id="internships-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl"
            >
              Automotive Internships
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#A1A1AA]">
            Two hands-on automotive industry internships across R&amp;D edge AI
            systems and plant production-line vision deployment.
          </p>
        </div>

        <div className="space-y-6">
          {siteContent.internships.map((bay, idx) => {
            const isFirst = idx === 0;
            return (
              <article
                key={bay.id}
                className={`${
                  isFirst ? "studio-card-orange" : "studio-card-teal"
                } rounded-3xl p-7 sm:p-9`}
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  {/* Left: Role, Company & Meta */}
                  <div className="flex flex-col justify-between lg:col-span-5">
                    <div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-display text-3xl font-extrabold ${
                            isFirst ? "text-[#FF6B42]" : "text-[#2DD4BF]"
                          }`}
                        >
                          {bay.index}
                        </span>
                        <span
                          className={`rounded-full border px-3 py-0.5 font-mono-tabular text-[11px] ${
                            isFirst
                              ? "border-[#FF6B42]/40 bg-[#FF6B42]/10 text-[#FF6B42]"
                              : "border-[#2DD4BF]/40 bg-[#2DD4BF]/10 text-[#2DD4BF]"
                          }`}
                        >
                          {bay.status}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-2xl font-bold text-[#FAFAFA]">
                        {bay.role}
                      </h3>
                      <p className="mt-2 flex items-start gap-2 text-sm font-medium text-[#E5C07B]">
                        <Briefcase
                          className="mt-0.5 h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{bay.company}</span>
                      </p>

                      <div className="mt-4 flex flex-wrap gap-4 font-mono-tabular text-xs text-[#A1A1AA]">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{bay.period}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{bay.location}</span>
                        </span>
                      </div>
                    </div>

                    <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                      {bay.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono-tabular text-[11px] text-[#FAFAFA]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right: Summary & 4 Highlights */}
                  <div className="border-t border-white/10 pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                    <p className="text-base font-medium leading-relaxed text-[#FAFAFA]">
                      {bay.summary}
                    </p>
                    <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#A1A1AA]">
                      {bay.highlights.map((item, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-3">
                          <span
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                              isFirst ? "bg-[#FF4D1C]" : "bg-[#2DD4BF]"
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
