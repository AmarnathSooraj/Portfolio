"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const LINES = ["Design that", "earns its place", "on the page."];

export default function Statement() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const node = root.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>("[data-statement-word]");

      gsap.fromTo(
        words,
        { opacity: 0.08 },
        {
          opacity: 1,
          stagger: 0.16,
          ease: "power2.out",
          scrollTrigger: {
            trigger: node,
            start: "top 70%",
            end: "bottom 45%",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        "[data-statement-rule]",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: node,
            start: "top 70%",
            end: "bottom 45%",
            scrub: 1,
          },
        }
      );
    }, node);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-ink py-12 sm:py-16 md:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -bottom-32 h-[32rem] w-[32rem] rounded-full bg-accent/10 blur-[120px]"
      />

      <div className="shell relative">
        <div className="grid gap-10 md:grid-cols-[8rem_1fr] md:gap-14">
          <div className="hidden md:block">
            <p className="font-mono text-[0.8rem] tracking-[0.2em] text-on-dark/50 uppercase">
              Principle
            </p>
          </div>

          <div>
            <p className="font-mono text-[0.8rem] tracking-[0.2em] text-on-dark/50 uppercase md:hidden">
              Principle
            </p>

            <p className="display mt-4 text-balance text-[clamp(2.25rem,7.5vw,5.5rem)] leading-[1] text-on-dark md:mt-6">
              {LINES.map((line, i) => (
                <span key={line} className="block overflow-hidden">
                  <span
                    data-statement-word
                    className={`inline-block ${i === 1 ? "text-accent" : ""}`}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </p>

            <span
              data-statement-rule
              className="mt-8 block h-px w-full origin-left bg-on-dark/25 sm:mt-10"
            />

            <p className="mt-6 max-w-lg font-serif text-lg leading-relaxed text-on-dark/70">
              Every pixel has to earn its place. If it does not help someone
              read, click or understand - it goes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
