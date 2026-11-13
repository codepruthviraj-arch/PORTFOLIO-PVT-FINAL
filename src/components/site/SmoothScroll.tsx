import { useEffect } from "react";

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    void Promise.all([import("lenis"), import("gsap"), import("gsap/ScrollTrigger")])
      .then(([{ default: Lenis }, { gsap }, { ScrollTrigger }]) => {
        if (disposed) return;

        gsap.registerPlugin(ScrollTrigger);
        const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9 });
        const updateScrollTrigger = () => ScrollTrigger.update();
        const raf = (time: number) => lenis.raf(time * 1000);

        lenis.on("scroll", updateScrollTrigger);
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);

        cleanup = () => {
          lenis.off("scroll", updateScrollTrigger);
          gsap.ticker.remove(raf);
          lenis.destroy();
        };
      })
      .catch((error: unknown) => {
        if (!disposed) console.error("Unable to initialize smooth page scrolling.", error);
      });

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return null;
}
