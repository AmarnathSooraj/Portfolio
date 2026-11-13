"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const dotEl = dot.current;
    const labelEl = label.current;
    if (!dotEl || !labelEl) return;

    const xTo = gsap.quickTo(dotEl, "x", { duration: 0.45, ease: "power2.out" });
    const yTo = gsap.quickTo(dotEl, "y", { duration: 0.45, ease: "power2.out" });
    const lxTo = gsap.quickTo(labelEl, "x", { duration: 0.6, ease: "power2.out" });
    const lyTo = gsap.quickTo(labelEl, "y", { duration: 0.6, ease: "power2.out" });

    const onMove = (event: MouseEvent) => {
      xTo(event.clientX);
      yTo(event.clientY);
      lxTo(event.clientX);
      lyTo(event.clientY);
    };

    const onOver = (event: MouseEvent) => {
      const target = (event.target as HTMLElement).closest(
        "a, button, [data-cursor]"
      );
      if (target) {
        const text = target.getAttribute("data-cursor");
        if (text) {
          labelEl.textContent = text;
          gsap.to(labelEl, {
            opacity: 1,
            scale: 1,
            duration: 0.35,
            ease: "power2.out",
          });
        } else {
          gsap.to(dotEl, {
            scale: 2.6,
            duration: 0.4,
            ease: "power2.out",
          });
        }
      }
    };

    const onOut = (event: MouseEvent) => {
      const target = (event.target as HTMLElement).closest(
        "a, button, [data-cursor]"
      );
      if (target) {
        gsap.to(dotEl, { scale: 1, duration: 0.4, ease: "power2.out" });
        gsap.to(labelEl, {
          opacity: 0,
          scale: 0.75,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, true);
    document.addEventListener("mouseout", onOut, true);

    gsap.to(dotEl, { opacity: 1, duration: 0.4 });

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver, true);
      document.removeEventListener("mouseout", onOut, true);
    };
  }, []);

  return (
    <div className="hidden md:block">
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[90] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink opacity-0 mix-blend-multiply"
      />
      <div
        ref={label}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 scale-75 rounded-full bg-ink px-3 py-1 font-mono text-[0.78rem] tracking-[0.12em] text-accent uppercase opacity-0"
      />
    </div>
  );
}
