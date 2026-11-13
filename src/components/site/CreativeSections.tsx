import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/lib/content";
import { ProjectCard } from "./ProjectCard";
import { SectionTitle } from "./Reveal";

export function CreativeSections({ projects }: { projects: Project[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !pin || !viewport || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let disposed = false;
    let revertContext: (() => void) | undefined;
    const previousOverflow = viewport.style.overflow;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([{ gsap }, { ScrollTrigger }]) => {
        if (disposed) return;

        gsap.registerPlugin(ScrollTrigger);
        viewport.style.overflow = "hidden";

        const context = gsap.context(() => {
          const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

          gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${distance()}`,
              pin,
              scrub: 0.6,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });
        }, section);

        revertContext = () => context.revert();
        ScrollTrigger.refresh();
      })
      .catch((error: unknown) => {
        if (!disposed) console.error("Unable to initialize the horizontal work gallery.", error);
      });

    return () => {
      disposed = true;
      revertContext?.();
      viewport.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <section ref={sectionRef} id="work" className="relative scroll-mt-24">
      <div
        ref={pinRef}
        className="flex h-[100svh] flex-col justify-center overflow-hidden pb-8 pt-24 sm:pb-10"
      >
        <div className="mx-auto w-full max-w-6xl px-6 md:px-14">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="label-mono mb-2 text-muted-foreground">/ Portfolio</p>
              <SectionTitle ghost="Selected">Selected Work</SectionTitle>
            </div>
            <p className="mb-2 hidden items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground sm:flex">
              Scroll to explore <ArrowRight className="h-4 w-4" />
            </p>
          </div>
        </div>

        <div
          ref={viewportRef}
          className="mt-7 w-full overflow-x-auto overscroll-x-contain sm:mt-9"
          aria-label="Selected work projects"
        >
          <div
            ref={trackRef}
            className="flex w-max items-stretch gap-4 px-4 pb-2 sm:gap-6 md:px-8 lg:px-[calc((100vw-72rem)/2)]"
          >
            {projects.map((project) => (
              <div
                key={project.slug}
                className="w-[min(78vw,26rem)] shrink-0 sm:w-[min(58vw,30rem)] lg:w-[min(40vw,32rem)]"
              >
                <ProjectCard p={project} />
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-4 flex w-full max-w-6xl justify-end px-6 md:px-14">
          <p className="label-mono text-muted-foreground sm:hidden">Swipe or scroll →</p>
        </div>
      </div>
    </section>
  );
}
