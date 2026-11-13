"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE } from "@/data/profile";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "journey", label: "Journey" },
  { id: "github", label: "Open source" },
  { id: "contact", label: "Contact" },
];

export default function LeftRail() {
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const onScroll = () => {
      const sections = SECTIONS.map((section) =>
        document.getElementById(section.id)
      ).filter((el): el is HTMLElement => Boolean(el));

      const current = sections.reduce<{ id: string; top: number } | null>(
        (acc, section) => {
          const top = section.getBoundingClientRect().top;
          if (top <= window.innerHeight * 0.4 && (!acc || top > acc.top)) {
            return { id: section.id, top };
          }
          return acc;
        },
        null
      );

      setActive(current?.id ?? "");

      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min(1, window.scrollY / height) : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-y-0 left-0 z-40 hidden w-14 flex-col items-center justify-between py-6 xl:flex">
      <span className="pointer-events-auto font-mono text-[0.78rem] tracking-[0.3em] text-ink-soft uppercase [writing-mode:vertical-rl]">
        {PROFILE.name} / Portfolio 2026
      </span>

      <nav className="pointer-events-auto flex flex-col items-center gap-4">
        {SECTIONS.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-label={section.label}
            className="group relative flex h-6 w-6 items-center justify-center"
          >
            <span
              className={`h-1.5 w-1.5 rotate-45 transition-all duration-300 ${
                active === section.id
                  ? "scale-125 bg-ink"
                  : "bg-ink/25 group-hover:bg-ink/60"
              }`}
            />
            <span className="pointer-events-none absolute left-full ml-3 font-mono text-[0.78rem] tracking-[0.16em] whitespace-nowrap text-ink uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              {section.label}
            </span>
          </a>
        ))}
      </nav>

      <div className="relative h-32 w-px bg-ink/20">
        <span
          className="absolute top-0 left-0 w-px origin-top bg-ink"
          style={{ height: "100%", transform: `scaleY(${progress})` }}
        />
      </div>
    </div>
  );
}
