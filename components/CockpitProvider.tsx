"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AmbientBackground } from "./AmbientBackground";
import { Navbar } from "./Navbar";
import { ScrollCarTrack } from "./ScrollCarTrack";

interface CockpitContextValue {
  reducedMotion: boolean;
  scrollToTarget: (href: string) => void;
  pauseSmoothScroll: (paused: boolean) => void;
}

const CockpitContext = createContext<CockpitContextValue>({
  reducedMotion: false,
  scrollToTarget: () => {},
  pauseSmoothScroll: () => {},
});

export function useCockpit() {
  return useContext(CockpitContext);
}

export function CockpitProvider({ children }: { children: ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const lenisRef = useRef<{
    scrollTo: (el: HTMLElement) => void;
    stop: () => void;
    start: () => void;
    destroy: () => void;
  } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    let cancelled = false;
    let cleanupFn: (() => void) | undefined;

    const timer = window.setTimeout(async () => {
      const [{ default: Lenis }] = await Promise.all([import("lenis")]);
      if (cancelled) return;

      const lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      let rafId = 0;
      const raf = (time: number) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);

      cleanupFn = () => {
        cancelAnimationFrame(rafId);
        lenis.destroy();
        lenisRef.current = null;
      };
    }, 150);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      cleanupFn?.();
    };
  }, [reducedMotion]);

  const pauseSmoothScroll = useCallback((paused: boolean) => {
    if (!lenisRef.current) return;
    if (paused) lenisRef.current.stop();
    else lenisRef.current.start();
  }, []);

  const scrollToTarget = useCallback(
    (href: string) => {
      const id = href.replace("#", "");
      const el = document.getElementById(id);
      if (!el) return;

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(el);
      } else {
        el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      }
    },
    [reducedMotion]
  );

  return (
    <CockpitContext.Provider
      value={{ reducedMotion, scrollToTarget, pauseSmoothScroll }}
    >
      <AmbientBackground />
      <Navbar onNavigate={scrollToTarget} />
      <ScrollCarTrack />
      <div className="relative">{children}</div>
    </CockpitContext.Provider>
  );
}
