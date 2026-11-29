"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { siteContent } from "@/data/content";
import { useCockpit } from "./CockpitProvider";

const NAV_LINKS = [
  { label: "Overview", href: "#about", id: "about" },
  { label: "Experience", href: "#internships", id: "internships" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Contact", href: "#contact", id: "contact" },
];

interface NavbarProps {
  onNavigate: (href: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const { reducedMotion } = useCockpit();
  const [activeId, setActiveId] = useState<string>("hero");
  const [showBg, setShowBg] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const [pillStyle, setPillStyle] = useState<{
    left: number;
    width: number;
    visible: boolean;
  }>({ left: 0, width: 0, visible: false });

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? window.scrollY / docHeight : 0;
      setShowBg(pct >= 0.09);

      const scrollMid = window.scrollY + window.innerHeight * 0.35;
      let current = "hero";
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollMid) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Measure the <li> directly inside <ul ref={listRef}> so offsetLeft is exact relative to <ul>
  useEffect(() => {
    if (activeId === "hero") {
      const t = window.setTimeout(
        () => setPillStyle((prev) => ({ ...prev, visible: false })),
        0
      );
      return () => window.clearTimeout(t);
    }
    const ul = listRef.current;
    if (!ul) return;
    const activeLi = ul.querySelector<HTMLLIElement>(
      `[data-nav-li="${activeId}"]`
    );
    if (!activeLi) return;

    const raf = requestAnimationFrame(() => {
      setPillStyle({
        left: activeLi.offsetLeft,
        width: activeLi.offsetWidth,
        visible: true,
      });
    });
    return () => cancelAnimationFrame(raf);
  }, [activeId]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-all duration-300 ${
        showBg || mobileOpen
          ? "border-b border-[#2DD4BF]/25 bg-[#09090B]/92 shadow-[0_8px_32px_rgba(0,0,0,0.55)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 pr-12 sm:px-8 sm:pr-16 lg:pr-24">
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, "#hero")}
          className="inline-flex min-h-[44px] items-center gap-2.5 text-sm font-semibold tracking-tight text-[#FAFAFA]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF6B42] font-sans text-xs font-extrabold tracking-tight text-[#09090B]">
            KN
          </span>
          <span className="font-display text-base tracking-tight">
            Kishore<span className="text-[#FF6B42]">.</span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul
            ref={listRef}
            className="relative flex items-center gap-1 rounded-full border border-[#2DD4BF]/25 bg-[#121216]/80 p-1"
          >
            <li
              aria-hidden="true"
              style={{
                transform: `translateX(${pillStyle.left}px)`,
                width: `${pillStyle.width}px`,
                opacity: pillStyle.visible ? 1 : 0,
              }}
              className={`pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-[#FF6B42] shadow-[0_0_20px_rgba(255,107,66,0.4)] ${
                reducedMotion
                  ? ""
                  : "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              }`}
            />
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li
                  key={item.id}
                  data-nav-li={item.id}
                  className="relative z-10"
                >
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    aria-current={isActive ? "location" : undefined}
                    className={`inline-flex min-h-[36px] items-center rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                      isActive
                        ? "text-[#09090B]"
                        : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={siteContent.owner.links.resumePdf}
            download
            className="studio-box-orange inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#121216]/85 px-4 py-1.5 text-xs font-medium text-[#FAFAFA] hover:text-[#FF6B42]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="studio-box-teal inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg bg-[#121216]/85 text-[#FAFAFA] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <nav
        aria-label="Mobile navigation"
        className={`overflow-hidden border-[#2DD4BF]/20 bg-[#09090B]/95 px-5 backdrop-blur-md transition-all duration-250 md:hidden ${
          mobileOpen
            ? "max-h-96 border-b py-4 opacity-100"
            : "pointer-events-none max-h-0 border-b-0 py-0 opacity-0"
        }`}
      >
        <ul className="space-y-1">
          {NAV_LINKS.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-[#FAFAFA] hover:bg-white/[0.05]"
              >
                <span>{item.label}</span>
                <span className="font-mono-tabular text-xs text-[#FF6B42]">
                  &rarr;
                </span>
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href={siteContent.owner.links.resumePdf}
              download
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#FF6B42] px-4 py-2 text-sm font-semibold text-[#09090B]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
