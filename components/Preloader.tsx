"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";

const emptySubscribe = () => () => {};

export default function Preloader() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const overlay = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const fired = useRef(false);

  useEffect(() => {
    if (!mounted) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      fired.current = true;
      (window as unknown as { __appReady?: boolean }).__appReady = true;
      window.dispatchEvent(new CustomEvent("app:ready"));
      return;
    }

    const value = { n: 0 };

    const signalReady = () => {
      if (fired.current) return;
      fired.current = true;
      (window as unknown as { __appReady?: boolean }).__appReady = true;
      window.dispatchEvent(new CustomEvent("app:ready"));
    };

    const tl = gsap.timeline({
      onComplete: () => {
        signalReady();
      },
    });

    tl.set(overlay.current, { yPercent: 0 })
      .fromTo(
        bar.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1, ease: "power2.inOut" },
        0
      )
      .to(
        value,
        {
          n: 100,
          duration: 1,
          ease: "power2.inOut",
          onUpdate: () => {
            if (counter.current) {
              counter.current.textContent = String(Math.round(value.n)).padStart(
                3,
                "0"
              );
            }
          },
        },
        0
      )
      // Hand control to the hero intro while the overlay is still lifting,
      // so the page never sits on an empty screen.
      .add(signalReady, 0.9)
      .to(
        overlay.current,
        {
          yPercent: -101,
          duration: 0.95,
          ease: "power3.inOut",
        },
        0.9
      )
      .set(overlay.current, { display: "none" });

    return () => {
      tl.kill();
      signalReady();
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      ref={overlay}
      aria-hidden
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-paper px-6 py-6 md:px-10 md:py-10"
    >
      <div className="flex items-baseline justify-between font-mono text-[0.88rem] tracking-[0.18em] text-ink-soft uppercase">
        <span>Portfolio</span>
        <span>Est. 2023</span>
      </div>

      <div className="flex items-end justify-between gap-6">
        <span className="display text-[clamp(2rem,8vw,5rem)] leading-none text-ink">
          Amarnath P S
        </span>
        <span
          ref={counter}
          className="font-mono text-[clamp(1.5rem,5vw,3rem)] leading-none text-ink"
        >
          000
        </span>
      </div>

      <div className="h-px w-full bg-ink/20">
        <span
          ref={bar}
          className="block h-px w-full origin-left bg-ink"
        />
      </div>
    </div>
  );
}
