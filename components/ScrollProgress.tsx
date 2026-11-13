"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const node = bar.current;
    if (!node) return;

    const ctx = gsap.context(() => {
      gsap.to(node, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-[60] hidden h-0.5 bg-transparent md:block">
      <div
        ref={bar}
        className="h-full origin-left scale-x-0 bg-ink"
        style={{ width: "100%" }}
      />
    </div>
  );
}
