"use client";

import Lenis from "lenis";
import { useRouter, usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "./motion";

type Ctx = {
  navigate: (href: string) => void;
  revealPage: () => void;
  lenis: () => Lenis | null;
};

const MotionContext = createContext<Ctx | null>(null);

export function useMotion() {
  const ctx = useContext(MotionContext);
  if (!ctx) throw new Error("useMotion moet binnen <Providers> staan");
  return ctx;
}

export default function Providers({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  // Smooth scrolling met Lenis, gekoppeld aan de GSAP-ticker
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Paginaovergang: zwart infaden, dan navigeren
  const navigate = useCallback(
    (href: string) => {
      if (busy.current) return;
      const target = href.split("#")[0] || "/";
      if (target === pathname) {
        const hash = href.includes("#") ? href.slice(href.indexOf("#")) : "";
        const el = hash ? document.querySelector(hash) : null;
        if (el instanceof HTMLElement) {
          lenisRef.current?.scrollTo(el, { offset: -100 }) ?? el.scrollIntoView();
          return;
        }
        lenisRef.current?.scrollTo(0) ?? window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (prefersReducedMotion() || !overlayRef.current) {
        router.push(href);
        return;
      }
      busy.current = true;
      lenisRef.current?.stop();
      gsap.to(overlayRef.current, {
        autoAlpha: 1,
        duration: 0.5,
        ease: "power2.inOut",
        onComplete: () => router.push(href),
      });
    },
    [pathname, router],
  );

  // Wordt aangeroepen door template.tsx zodra de nieuwe pagina staat
  const revealPage = useCallback(() => {
    const hash = window.location.hash ? document.querySelector(window.location.hash) : null;
    if (hash instanceof HTMLElement) {
      requestAnimationFrame(() =>
        lenisRef.current
          ? lenisRef.current.scrollTo(hash, { offset: -100, immediate: true })
          : hash.scrollIntoView(),
      );
    } else {
      window.scrollTo(0, 0);
      lenisRef.current?.scrollTo(0, { immediate: true });
    }
    lenisRef.current?.start();
    busy.current = false;
    const el = overlayRef.current;
    if (!el || gsap.getProperty(el, "opacity") === 0) return;
    gsap.to(el, { autoAlpha: 0, duration: 0.6, delay: 0.1, ease: "power2.out" });
  }, []);

  return (
    <MotionContext.Provider
      value={{ navigate, revealPage, lenis: () => lenisRef.current }}
    >
      {children}
      <div
        ref={overlayRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[70] bg-ink opacity-0 invisible"
      />
    </MotionContext.Provider>
  );
}
