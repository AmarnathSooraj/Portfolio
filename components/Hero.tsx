"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE, SOCIALS } from "@/data/profile";

function Seal() {
  return (
    <div
      data-hero-seal
      className="relative grid h-24 w-24 place-items-center opacity-0 md:h-32 md:w-32"
    >
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full animate-[spin_20s_linear_infinite]"
      >
        <defs>
          <path
            id="seal-path"
            d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"
          />
        </defs>
        <text className="fill-ink text-[14px] tracking-[0.3em] uppercase">
          <textPath href="#seal-path">
            Available for work · 2026 · Available for work ·
          </textPath>
        </text>
      </svg>
      <span className="font-mono text-[0.78rem] leading-relaxed tracking-[0.14em] text-ink uppercase">
        Hire
        <br />
        me
      </span>
    </div>
  );
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const root = useRef<HTMLElement>(null);
  const nameWords = PROFILE.name.split(" ");

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((value) => (value + 1) % PROFILE.roles.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const node = root.current;
    if (!node) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      gsap.set(
        "[data-hero-word], [data-hero-role], [data-hero-tag], [data-hero-btn], [data-hero-meta], [data-hero-seal], [data-hero-portrait], [data-hero-portrait-bg]",
        { opacity: 1, y: 0, yPercent: 0, scale: 1, rotate: 0 }
      );
      return;
    }

    let intro: gsap.core.Timeline | undefined;
    let played = false;
    let fallbackTimer: ReturnType<typeof setTimeout> | undefined;

    const start = () => {
      if (played || !intro) return;
      played = true;
      if (fallbackTimer) clearTimeout(fallbackTimer);
      intro.play(0);
    };

    const ctx = gsap.context(() => {
      intro = gsap.timeline({ paused: true });

      intro
        .fromTo(
          "[data-hero-word]",
          { yPercent: 120 },
          { yPercent: 0, duration: 1.4, ease: "power3.out", stagger: 0.1 }
        )
        .fromTo(
          "[data-hero-role]",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
          "-=0.85"
        )
        .fromTo(
          "[data-hero-tag]",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.95, ease: "power2.out" },
          "-=0.65"
        )
        .fromTo(
          "[data-hero-portrait]",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" },
          "-=0.75"
        )
        .fromTo(
          "[data-hero-portrait-bg]",
          { opacity: 0 },
          { opacity: 1, duration: 0.7, ease: "power2.out" },
          "-=0.1"
        )
        .fromTo(
          "[data-hero-btn]",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power2.out", stagger: 0.08 },
          "-=0.7"
        )
        .fromTo(
          "[data-hero-meta]",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power2.out", stagger: 0.05 },
          "-=0.6"
        )
        .fromTo(
          "[data-hero-seal]",
          { opacity: 0, scale: 0.94, rotate: -12 },
          { opacity: 1, scale: 1, rotate: 0, duration: 1.2, ease: "power2.out" },
          "-=0.85"
        );

      gsap.fromTo(
        "[data-hero-title]",
        { yPercent: 0, opacity: 1 },
        {
          yPercent: -8,
          opacity: 0.5,
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: node,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );

      gsap.to("[data-hero-grid]", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: node,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });

      const magnetic = node.querySelector("[data-magnetic]") as HTMLElement | null;
      if (magnetic) {
        const xTo = gsap.quickTo(magnetic, "x", {
          duration: 0.6,
          ease: "power2.out",
        });
        const yTo = gsap.quickTo(magnetic, "y", {
          duration: 0.6,
          ease: "power2.out",
        });

        const onMove = (event: MouseEvent) => {
          const rect = magnetic.getBoundingClientRect();
          xTo((event.clientX - (rect.left + rect.width / 2)) * 0.22);
          yTo((event.clientY - (rect.top + rect.height / 2)) * 0.3);
        };

        const onLeave = () => {
          xTo(0);
          yTo(0);
        };

        magnetic.addEventListener("mousemove", onMove);
        magnetic.addEventListener("mouseleave", onLeave);
      }
    }, node);

    if ((window as unknown as { __appReady?: boolean }).__appReady) {
      start();
    } else {
      window.addEventListener("app:ready", start, { once: true });
      // Fallback safety timeout so mobile never gets stuck with invisible hero elements
      fallbackTimer = setTimeout(start, 2200);
    }

    return () => {
      if (fallbackTimer) clearTimeout(fallbackTimer);
      window.removeEventListener("app:ready", start);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="top"
      ref={root}
      className="relative overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16 md:pt-40 md:pb-24"
    >
      <div
        data-hero-grid
        aria-hidden
        className="pointer-events-none absolute inset-0 grid-lines opacity-[0.18] [mask-image:radial-gradient(ellipse_at_top,black,transparent_65%)]"
      />

      <div className="shell relative">
        <div className="flex flex-col items-center gap-y-1 border-b border-ink/20 pb-4 text-center sm:flex-row sm:flex-wrap sm:items-center sm:justify-start sm:gap-x-8 sm:gap-y-2 sm:text-left">
          <span className="inline-flex items-center gap-2.5 text-[0.75rem] font-medium tracking-[0.2em] text-ink-soft uppercase">
            {PROFILE.available}
          </span>
          <span className="font-mono text-[0.82rem] text-ink-soft">
            {PROFILE.location}
          </span>
        </div>

        <div className="mt-4 grid gap-6 sm:mt-12 sm:gap-12 lg:grid-cols-[minmax(0,1fr)_auto_auto] lg:items-center lg:gap-12 xl:gap-16">
          <div className="order-1 max-w-fit lg:order-none lg:col-start-1 lg:row-start-1">
            <h1
              data-hero-title
              className="display break-words text-[clamp(2.75rem,12vw,9.5rem)] leading-[0.85] tracking-[-0.055em] text-balance text-ink sm:text-[clamp(3.5rem,13vw,9.5rem)] sm:leading-[0.8]"
            >
              {nameWords.map((word, i) => (
                <span
                  key={`${word}-${i}`}
                  className="inline-block overflow-hidden align-bottom pb-[0.08em]"
                >
                  <span data-hero-word className="inline-block">
                    {word}
                    {i < nameWords.length - 1 ? "\u00A0" : ""}
                  </span>
                </span>
              ))}
            </h1>
          </div>

          <div className="-order-1 flex justify-center px-2 sm:px-0 lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:justify-center">
            <div className="relative w-[min(100%,21rem)] sm:w-64 md:w-72 lg:w-72 xl:w-80 2xl:w-96">
              <div
                aria-hidden
                data-hero-portrait-bg
                className="pointer-events-none absolute inset-0 bg-[#FFA500] opacity-0"
              />
              <Image
                src="/amarnath.png"
                alt="Portrait of Amarnath P S"
                width={589}
                height={670}
                preload
                unoptimized
                data-hero-portrait
                className="relative z-10 block h-auto w-full opacity-0 grayscale transition duration-500 ease-out hover:grayscale-0"
              />
            </div>
          </div>

          <div className="order-2 max-w-fit lg:order-none lg:col-start-1 lg:row-start-2">
            <div
              data-hero-role
              className="flex items-center gap-2 opacity-0 md:gap-4"
            >
              <span className="relative flex h-8 max-w-full items-center overflow-hidden text-[clamp(1.5rem,3.4vw,3rem)] font-medium text-accent-deep md:h-10">
                <span
                  key={index}
                  className="animate-role-in block leading-none"
                >
                  {PROFILE.roles[index]}
                </span>
              </span>
            </div>

            <p
              data-hero-tag
              className="mt-2 max-w-xl text-pretty text-base leading-relaxed text-ink/80 opacity-0 sm:mt-6 sm:text-lg"
            >
              {PROFILE.tagline}
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#work"
                data-hero-btn
                data-magnetic
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-on-dark opacity-0 sm:w-auto"
              >
                View selected work
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  -&gt;
                </span>
              </a>
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noopener noreferrer"
                data-hero-btn
                className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-ink/30 px-7 py-3.5 text-sm font-medium text-ink opacity-0 transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-on-dark sm:w-auto"
              >
                Download resume
              </a>
            </div>
          </div>

          <div className="order-3 flex flex-col items-start gap-6 sm:gap-8 lg:order-none lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:items-end lg:gap-12">
            <Seal />

            <ul className="grid w-full gap-px border-t border-ink/20 sm:grid-cols-2 lg:w-auto lg:grid-cols-1 lg:border-t-0 lg:border-l lg:pl-8">
              {SOCIALS.map((social) => (
                <li
                  key={social.label}
                  data-hero-meta
                  className="border-b border-ink/20 py-4 pr-6 opacity-0 lg:border-b-0"
                >
                  <a href={social.href} className="group block">
                    <span className="font-mono text-[0.8rem] tracking-[0.16em] text-ink-soft uppercase">
                      {social.label}
                    </span>
                    <span className="mt-1 block truncate text-sm text-ink underline decoration-ink/25 underline-offset-[6px] transition-colors group-hover:decoration-ink">
                      {social.handle}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
