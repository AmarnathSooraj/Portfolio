"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type SectionProps = {
  index: string;
  label: string;
  title: ReactNode;
  description?: string;
  children: React.ReactNode;
  id?: string;
  className?: string;
  tone?: "light" | "dark";
};

export default function Section({
  index,
  label,
  title,
  description,
  children,
  id,
  className = "",
  tone = "light",
}: SectionProps) {
  const root = useRef<HTMLElement>(null);
  const isPlain = typeof title === "string";
  const words = isPlain ? (title as string).split(" ") : [];
  const dark = tone === "dark";

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const node = root.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(
        node.querySelectorAll("[data-ghost], [data-label], [data-word], [data-title]"),
        { opacity: 1, xPercent: 0, yPercent: 0, y: 0 }
      );
      return;
    }

    const ctx = gsap.context(() => {
      const targets = node.querySelectorAll("[data-word]");

      gsap.fromTo(
        node.querySelector("[data-ghost]"),
        { xPercent: 18, opacity: 0 },
        {
          xPercent: 0,
          opacity: 1,
          duration: 1.8,
          ease: "power2.out",
          force3D: true,
          scrollTrigger: { trigger: node, start: "top 85%", once: true },
        }
      );

      gsap.fromTo(
        node.querySelectorAll("[data-label]"),
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          ease: "power2.out",
          stagger: 0.04,
          scrollTrigger: { trigger: node, start: "top 85%", once: true },
        }
      );

      if (targets.length) {
        gsap.fromTo(
          targets,
          { yPercent: 118 },
          {
            yPercent: 0,
            duration: 1.25,
            ease: "power3.out",
            stagger: 0.06,
            scrollTrigger: { trigger: node, start: "top 85%", once: true },
          }
        );
      } else {
        gsap.fromTo(
          node.querySelector("[data-title]"),
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: "power2.out",
            scrollTrigger: { trigger: node, start: "top 85%", once: true },
          }
        );
      }
    }, node);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id={id}
      ref={root}
      className={`relative overflow-hidden py-12 sm:py-16 md:py-24 ${className}`}
    >
      <span
        data-ghost
        aria-hidden
        className={`display pointer-events-none absolute -top-10 right-[-0.08em] max-w-full overflow-hidden text-[clamp(6rem,22vw,22rem)] leading-[0.75] opacity-0 select-none ${
          dark ? "text-on-dark/10" : "text-ink/[0.07]"
        }`}
      >
        {index}
      </span>

      <div className="shell relative">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[8rem_minmax(0,1fr)] md:gap-14">
          <aside className="hidden md:block">
            <p
              data-label
              className="font-mono text-[0.8rem] tracking-[0.2em] uppercase opacity-0"
            >
              <span className={dark ? "text-on-dark" : "text-ink"}>{index}</span>
              <span
                className={`px-2 ${dark ? "text-on-dark/40" : "text-ink-soft/50"}`}
              >
                /
              </span>
              <span className={dark ? "text-on-dark/60" : "text-ink-soft"}>
                {label}
              </span>
            </p>
          </aside>

          <div className="min-w-0">
            <p
              data-label
              className={`font-mono text-[0.8rem] tracking-[0.2em] uppercase opacity-0 md:hidden ${
                dark ? "text-on-dark/60" : "text-ink-soft"
              }`}
            >
              <span className={dark ? "text-on-dark" : "text-ink"}>{index}</span>
              <span
                className={`px-2 ${dark ? "text-on-dark/40" : "text-ink-soft/50"}`}
              >
                /
              </span>
              {label}
            </p>

            <h2
              data-title
              className={`display mt-4 text-balance break-words text-[clamp(2.25rem,6.5vw,4.5rem)] md:mt-6 ${
                dark ? "text-on-dark" : "text-ink"
              }`}
            >
              {isPlain
                ? words.map((word, i) => (
                    <span
                      key={`${word}-${i}`}
                      className="inline-block overflow-hidden align-bottom pb-[0.08em]"
                    >
                      <span data-word className="inline-block">
                        {word}
                        {i < words.length - 1 ? "\u00A0" : ""}
                      </span>
                    </span>
                  ))
                : title}
            </h2>

            {description ? (
              <p
                className={`mt-4 max-w-xl text-sm leading-relaxed md:mt-5 md:text-base ${
                  dark ? "text-on-dark/65" : "text-ink-soft"
                }`}
              >
                {description}
              </p>
            ) : null}

            <div className="mt-8 sm:mt-10 md:mt-12">{children}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
