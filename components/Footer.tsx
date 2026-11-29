import { ArrowUp } from "lucide-react";
import { siteContent } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#09090B] py-10">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col items-center justify-between gap-4 px-5 pr-12 text-xs text-[#A1A1AA] sm:flex-row sm:px-8 sm:pr-14 lg:pr-20">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>
            &copy; {siteContent.site.copyrightYear} {siteContent.owner.name}
          </span>
          <span aria-hidden="true">&middot;</span>
          <span>Chennai, India</span>
        </div>

        <a
          href="#hero"
          className="studio-box-teal inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white/[0.03] px-4 py-2 font-mono-tabular text-xs text-[#FAFAFA] hover:text-[#2DD4BF]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
