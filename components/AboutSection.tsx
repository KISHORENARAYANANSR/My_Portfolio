import { Award, Compass, GraduationCap } from "lucide-react";
import { siteContent } from "@/data/content";

export function AboutSection() {
  const { owner, certifications } = siteContent;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-white/[0.08] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 pr-12 sm:px-8 sm:pr-16 lg:pr-20">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#FF6B42]">
              01 · PROFILE &amp; CREDENTIALS
            </span>
            <h2
              id="about-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl"
            >
              Education &amp; Focus Areas
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {owner.areasOfInterest.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-2 rounded-full border border-[#2DD4BF]/35 bg-[#2DD4BF]/10 px-4 py-1.5 text-xs font-medium text-[#2DD4BF]"
              >
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{area}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Education Monolith */}
          <div className="studio-card-orange flex flex-col justify-between rounded-3xl p-7 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-tabular text-xs uppercase tracking-wider text-[#E5C07B]">
                  {owner.education.period}
                </span>
                <GraduationCap
                  className="h-5 w-5 text-[#FF4D1C]"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold text-[#FAFAFA]">
                {owner.education.institution}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                {owner.education.degree}
              </p>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="flex items-baseline justify-between">
                <span className="font-mono-tabular text-xs uppercase tracking-wider text-[#A1A1AA]">
                  Current CGPA
                </span>
                <span className="font-mono-tabular text-xs text-[#2DD4BF]">
                  {owner.education.cgpaNote}
                </span>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display text-4xl font-extrabold text-[#FAFAFA]">
                  8.14
                </span>
                <span className="font-mono-tabular text-base text-[#A1A1AA]">
                  / 10
                </span>
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#FF4D1C] via-[#E5C07B] to-[#2DD4BF]"
                  style={{ width: "81.4%" }}
                />
              </div>
            </div>
          </div>

          {/* 5 Verified Certifications */}
          <div className="studio-card-teal rounded-3xl p-7 sm:p-8 lg:col-span-7">
            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-[#E5C07B]" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-[#FAFAFA]">
                  Technical Certifications
                </h3>
              </div>
              <span className="font-mono-tabular text-xs text-[#A1A1AA]">
                05 VERIFIED
              </span>
            </div>

            <ul className="divide-y divide-white/[0.08]">
              {certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center sm:gap-4"
                >
                  <span className="text-sm font-medium text-[#FAFAFA]">
                    {cert.title}
                  </span>
                  <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-3 py-0.5 font-mono-tabular text-[11px] text-[#2DD4BF]">
                    {cert.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
