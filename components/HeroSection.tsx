import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { siteContent, withBasePath } from "@/data/content";

export function HeroSection() {
  const { owner } = siteContent;

  const quickHighlights = [
    { value: "02", label: "Automotive Internships · RNTBCI & Renault Group" },
    { value: "04", label: "Connected Vehicle & Edge AI Systems" },
    { value: "8.14", label: "B.E. CSE (IoT) CGPA / 10" },
    { value: "05", label: "Verified Embedded & Cloud Certifications" },
  ];

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden border-b border-white/[0.08] pt-24 pb-12"
    >
      {/* Theme-Matched Dark Studio Automotive Image + Animated Light Sweep */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src={withBasePath("/images/hero-car-super.webp")}
          alt=""
          fill
          priority
          quality={70}
          sizes="(max-width: 768px) 640px, 1280px"
          className="object-cover object-right opacity-75"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, #09090B 18%, rgba(9,9,11,0.74) 48%, rgba(9,9,11,0.18) 100%), linear-gradient(180deg, rgba(9,9,11,0.5) 0%, rgba(9,9,11,0) 28%, #09090B 98%)",
          }}
        />
        <div className="hero-light-sweep absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#FF6B42]/[0.06] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto my-auto w-full max-w-[1240px] px-5 py-10 pr-12 sm:px-8 sm:pr-16 lg:pr-20">
        <div className="max-w-5xl">
          <h1
            id="hero-heading"
            className="font-display text-[26px] font-extrabold leading-[1.08] tracking-tight text-[#FAFAFA] sm:text-5xl lg:text-6xl xl:text-[68px]"
          >
            <span className="block">Kishore</span>
            <span className="mt-1 block whitespace-nowrap">
              Narayanan S R
            </span>
          </h1>

          <p className="mt-4 text-lg font-medium tracking-tight text-[#FF6B42] sm:text-2xl">
            {owner.headline}
          </p>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            {owner.summary}
          </p>

          {/* Primary Actions */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#projects"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#FF6B42] px-7 py-2.5 text-sm font-bold text-[#09090B] shadow-[0_12px_32px_rgba(255,107,66,0.35)] transition-all hover:bg-[#ff825f] sm:w-auto"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={owner.links.resumePdf}
              download
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-[#121216]/85 px-6 py-2.5 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-[#2DD4BF] hover:text-[#2DD4BF] sm:w-auto"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <div className="flex items-center gap-2 sm:ml-2">
              <a
                href={owner.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/15 bg-[#121216]/85 text-[#A1A1AA] transition-colors hover:border-[#FF6B42] hover:text-[#FAFAFA]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                </svg>
              </a>
              <a
                href={owner.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/15 bg-[#121216]/85 text-[#A1A1AA] transition-colors hover:border-[#2DD4BF] hover:text-[#2DD4BF]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hero Highlight Strip */}
      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 pr-12 sm:px-8 sm:pr-16 lg:pr-20">
        <dl className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6 lg:grid-cols-4">
          {quickHighlights.map((item, idx) => (
            <div
              key={item.label}
              className={`${
                idx % 2 === 0 ? "studio-box-orange" : "studio-box-teal"
              } rounded-2xl bg-[#121216]/75 p-4`}
            >
              <dt className="font-display text-2xl font-extrabold text-[#FAFAFA] sm:text-3xl">
                {item.value}
              </dt>
              <dd className="mt-1 text-xs leading-snug text-[#A1A1AA]">
                {item.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
