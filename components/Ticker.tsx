"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE } from "@/data/profile";
import { TICKER } from "@/data/skills";

export default function Ticker() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const node = root.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // The marquee is intentionally desktop-only; keep GSAP work off phones.
      mm.add("(min-width: 768px)", () => {
        const track = node.querySelector("[data-ticker-track]");
        if (!track) return;

        const distance = () => track.scrollWidth / 2;

        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: node,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        gsap.fromTo(
          node,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: { trigger: node, start: "top 88%", once: true },
          }
        );
      });
    }, node);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      aria-label="Technologies I work with"
      className="hidden overflow-hidden border-y border-ink/20 py-7 sm:py-10 md:block"
    >
      <div data-ticker-track className="flex w-max items-center gap-6 sm:gap-10">
        {[...TICKER, ...TICKER].map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-6 text-[clamp(1.5rem,3.5vw,2.75rem)] font-medium whitespace-nowrap text-ink sm:gap-10"
          >
            {item}
            <span className="h-2 w-2 rotate-45 bg-accent-deep" />
          </span>
        ))}
      </div>
      <p className="sr-only">
        {PROFILE.name} works with {TICKER.join(", ")}.
      </p>
    </section>
  );
}
