"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS } from "@/data/projects";
import { GITHUB_PROFILE_URL } from "@/lib/github";
import Reveal from "./Reveal";

export default function Projects() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const node = section.current;
    const trackNode = track.current;
    if (!node || !trackNode) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop only horizontal scroll pinning
      mm.add("(min-width: 1024px)", () => {
        const distance = () =>
          Math.max(0, trackNode.scrollWidth - window.innerWidth);

        const tween = gsap.to(trackNode, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: node,
            start: "top top",
            end: () => `+=${distance() + window.innerHeight * 0.35}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        gsap.utils
          .toArray<HTMLElement>("[data-project-card]", trackNode)
          .forEach((card) => {
            gsap.fromTo(
              card.querySelector("[data-project-title]"),
              { yPercent: 40 },
              {
                yPercent: 0,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: tween,
                  start: "left 95%",
                  end: "left 40%",
                  scrub: 0.6,
                },
              }
            );

            gsap.fromTo(
              card.querySelectorAll("[data-project-fade]"),
              { opacity: 0.25 },
              {
                opacity: 1,
                ease: "none",
                stagger: 0.06,
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: tween,
                  start: "left 95%",
                  end: "left 45%",
                  scrub: 0.6,
                },
              }
            );
          });
      });
    }, node);

    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={section} className="py-12 sm:py-16 lg:overflow-hidden lg:py-24">
      <div className="shell">
        <Reveal>
          <div className="grid gap-6 md:grid-cols-[8rem_1fr] md:gap-14">
            <div className="hidden md:block">
              <span className="display block text-[clamp(2.75rem,4vw,4rem)] leading-none text-ink/20">
                04
              </span>
              <p className="mt-3 font-mono text-[0.82rem] tracking-[0.2em] text-ink-soft uppercase">
                Work
              </p>
            </div>

            <div>
              <p className="font-mono text-[0.82rem] tracking-[0.2em] text-ink-soft uppercase md:hidden">
                <span className="text-ink">04</span>
                <span className="px-2 text-ink-soft/50">/</span>
                Work
              </p>
              <h2 className="display mt-3 text-[clamp(2.25rem,6.5vw,4.5rem)] text-ink md:mt-0">
                Products shipped, end to end.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft md:text-base">
                Selected client and personal projects built with modern frontend and backend architecture.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Mobile & Tablet: Natural responsive stacked grid (< 1024px) */}
        <div className="mt-8 grid gap-6 sm:mt-10 sm:grid-cols-2 sm:gap-8 lg:hidden">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.index} delay={i * 80}>
              <article className="flex h-full flex-col justify-between border-t border-ink/25 pt-5">
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-sm font-semibold text-accent-deep">
                      {project.index}
                    </span>
                    <span className="font-mono text-[0.8rem] tracking-[0.16em] text-ink-soft uppercase">
                      {project.category}
                      <span className="px-1.5 text-ink-soft/40">/</span>
                      {project.year}
                    </span>
                  </div>

                  <h3 className="display mt-3 text-balance text-[clamp(1.75rem,5vw,2.5rem)] leading-[1.05] text-ink">
                    {project.title}
                  </h3>

                  <p className="mt-3 font-serif text-base leading-relaxed text-ink/75">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-ink/15 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-ink/5 px-2.5 py-1 font-mono text-xs text-ink-soft"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="mt-4 inline-flex min-h-11 items-center gap-2 font-mono text-[0.82rem] tracking-[0.14em] text-ink uppercase underline decoration-ink/30 underline-offset-[6px] transition-colors hover:decoration-ink"
                  >
                    Enquire about project
                    <span aria-hidden>-&gt;</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Desktop (>= 1024px): Signature horizontal pinned slider */}
      <div
        ref={track}
        className="hidden lg:mt-14 lg:flex lg:gap-14 lg:pl-[max(3rem,calc((100vw-3rem-8rem-3.5rem)/2+8rem+3.5rem))]"
        data-project-track
      >
        {PROJECTS.map((project) => (
          <article
            key={project.index}
            data-project-card
            className="group flex w-[28vw] shrink-0 flex-col border-t border-ink/25 pt-5"
          >
            <div
              data-project-fade
              className="flex items-baseline justify-between gap-6"
            >
              <span className="font-mono text-sm text-ink-soft">
                {project.index}
              </span>
              <span className="font-mono text-[0.8rem] tracking-[0.16em] text-ink-soft uppercase">
                {project.category}
                <span className="px-2 text-ink-soft/50">/</span>
                {project.year}
              </span>
            </div>

            <h3
              data-project-title
              className="display mt-4 text-[clamp(1.9rem,3.6vw,3rem)] leading-[0.92] text-ink"
            >
              {project.title}
            </h3>

            <p
              data-project-fade
              className="mt-4 font-serif text-[1.05rem] leading-relaxed text-ink/75"
            >
              {project.summary}
            </p>

            <div
              data-project-fade
              className="mt-auto flex flex-col items-start gap-3 pt-6"
            >
              <p className="text-[0.95rem] leading-relaxed text-ink-soft">
                {project.stack.join("  ·  ")}
              </p>
              <a
                href="#contact"
                className="font-mono text-[0.8rem] tracking-[0.14em] text-ink uppercase underline decoration-ink/30 underline-offset-[6px] transition-colors hover:decoration-ink"
              >
                Enquire
                <span aria-hidden> -&gt;</span>
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="shell mt-10 sm:mt-12 md:mt-20">
        <Reveal delay={120}>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-ink p-6 sm:flex-row sm:items-center sm:p-8 md:p-12">
            <div>
              <p className="display text-[clamp(1.5rem,4vw,2.5rem)] text-accent">
                More in the workshop.
              </p>
              <p className="mt-2 text-sm text-on-dark-soft md:text-base">
                Check out active open source repos and experimental projects.
              </p>
            </div>
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full shrink-0 rounded-full bg-accent px-7 py-3.5 text-center text-sm font-semibold text-accent-ink transition-transform duration-300 hover:-translate-y-0.5 sm:w-auto"
            >
              Browse GitHub
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
