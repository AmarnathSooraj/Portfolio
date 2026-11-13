"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GITHUB_USERNAME } from "@/lib/github";

type Day = {
  date: string;
  count: number;
  level: number;
};

type Week = Day[];

const GITHUB_USER = GITHUB_USERNAME;

// GitHub's green contribution palette. The empty-cell tone is adapted to the
// dark card so the graph reads as part of the surface.
const LEVEL_COLORS = [
  "#4b4b45",
  "#9be9a8",
  "#40c463",
  "#30a14e",
  "#216e39",
];

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function ContributionBlock({
  level,
  count,
  date,
}: {
  level: number;
  count: number;
  date: string;
}) {
  const label = count === 1 ? "contribution" : "contributions";
  const formatted = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00Z`));
  return (
    <span
      title={`${count} ${label} on ${formatted}`}
      className="block aspect-square w-full shrink-0 rounded-[2px] transition-transform duration-200 hover:scale-125"
      style={{ backgroundColor: LEVEL_COLORS[level] ?? LEVEL_COLORS[0] }}
    />
  );
}

function monthLabels(weeks: Week[]): (string | null)[] {
  const labels: (string | null)[] = [];
  let last = -1;

  weeks.forEach((week, i) => {
    const first = week[0];
    if (!first) {
      labels[i] = null;
      return;
    }
    const month = new Date(first.date).getUTCMonth();
    if (month !== last) {
      labels[i] = MONTHS[month];
      last = month;
    } else {
      labels[i] = null;
    }
  });

  return labels;
}

export default function GithubContributions() {
  const [weeks, setWeeks] = useState<Week[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const scrollContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // When the graph is wider than the card, start at the most recent weeks.
    // On wider viewports it fits, so this is a no-op.
    if (weeks.length && scrollContainer.current) {
      const el = scrollContainer.current;
      el.scrollLeft = el.scrollWidth;
    }
  }, [weeks.length]);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("/api/github/contributions");
        if (!res.ok) throw new Error(`Request failed (${res.status})`);

        const json = await res.json();
        if (cancelled) return;

        if (json.error || !Array.isArray(json.weeks)) {
          throw new Error(json.error ?? "No contribution data");
        }

        setWeeks(json.weeks);
        setTotal(json.total ?? 0);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Could not load contributions"
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (loading || error) return;

    gsap.registerPlugin(ScrollTrigger);

    const node = root.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set("[data-cell]", { scale: 1, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const cells = gsap.utils.toArray<HTMLElement>("[data-cell]", node);

      gsap.fromTo(
        cells,
        { scale: 0.4, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.65,
          ease: "power2.out",
          stagger: {
            amount: 1.4,
            grid: [7, weeks.length],
            from: "start",
          },
          scrollTrigger: {
            trigger: node,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, node);

    return () => ctx.revert();
  }, [loading, error, weeks.length]);

  if (loading) {
    return (
      <div className="flex h-48 w-full max-w-[60rem] items-center justify-center rounded-2xl border border-white/10 bg-ink">
        <span className="h-2 w-2 animate-pulse-dot rounded-full bg-paper" />
        <span className="ml-3 font-mono text-[0.8rem] tracking-[0.16em] text-on-dark/70 uppercase">
          Loading contributions
        </span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full max-w-[60rem] rounded-2xl border border-white/10 bg-ink p-5">
        <p className="text-sm text-on-dark">Contribution graph is unavailable</p>
        <p className="mt-1 text-[0.9rem] text-on-dark/70">{error}</p>
        <a
          href={`https://github.com/${GITHUB_USER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex min-h-11 items-center text-[0.9rem] text-paper underline decoration-white/30 underline-offset-[6px] transition-colors hover:decoration-white"
        >
          View on GitHub
        </a>
      </div>
    );
  }

  const labels = monthLabels(weeks);
  const dayNames = ["", "Mon", "", "Wed", "", "Fri", ""];

  return (
    <div ref={root} className="w-full max-w-[60rem]">
      <div className="rounded-2xl border border-white/10 bg-ink p-3 sm:p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
          <p className="text-sm text-on-dark">
            <span className="font-semibold text-on-dark">
              {total.toLocaleString()}
            </span>{" "}
            contributions in the last year
          </p>
          <a
            href={`https://github.com/${GITHUB_USER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-[0.85rem] text-on-dark underline decoration-white/30 underline-offset-[6px] transition-colors hover:decoration-white sm:min-h-0 sm:text-[0.9rem]"
          >
            github.com/{GITHUB_USER}
          </a>
        </div>

        <p className="mt-1 font-mono text-[0.72rem] tracking-[0.14em] text-on-dark/50 uppercase lg:hidden">
          Swipe to explore timeline &rarr;
        </p>

        <div
          ref={scrollContainer}
          className="mt-4 min-w-0 touch-pan-x overflow-x-auto overscroll-x-contain [scrollbar-width:none] [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden"
        >
          <div className="mx-auto flex w-full max-w-[58rem] gap-[3px]">
            <div className="sticky left-0 z-10 flex shrink-0 flex-col bg-ink pt-[23px] pr-1.5 text-[0.6rem] leading-none text-on-dark/60">
              <div className="grid flex-1 grid-rows-[repeat(7,minmax(0,1fr))] gap-[3px]">
                {dayNames.map((day, i) => (
                  <span key={i} className="flex items-center justify-end">
                    {day}
                  </span>
                ))}
              </div>
            </div>

            {weeks.map((week, wi) => (
              <div
                key={wi}
                className="flex min-w-[10px] flex-1 flex-col gap-[3px]"
              >
                <div className="relative h-5">
                  <span className="absolute top-0 left-0 text-[0.7rem] leading-5 whitespace-nowrap text-on-dark/60">
                    {labels[wi]}
                  </span>
                </div>
                <div className="flex flex-col gap-[3px]">
                  {week.length === 0
                    ? Array.from({ length: 7 }).map((_, di) => (
                        <span
                          key={di}
                          data-cell
                          className="aspect-square w-full shrink-0 rounded-[2px] opacity-0"
                          style={{ backgroundColor: LEVEL_COLORS[0] }}
                        />
                      ))
                    : week.map((day) => (
                        <span key={day.date} data-cell className="opacity-0">
                          <ContributionBlock
                            level={day.level}
                            count={day.count}
                            date={day.date}
                          />
                        </span>
                      ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3 border-t border-white/10 pt-3 text-[0.7rem] text-on-dark/60">
          <div className="flex items-center gap-1.5">
            <span>Less</span>
            {LEVEL_COLORS.map((color) => (
              <span
                key={color}
                className="aspect-square w-2.5 shrink-0 rounded-[2px]"
                style={{ backgroundColor: color }}
              />
            ))}
            <span>More</span>
          </div>
          <span className="hidden sm:block">Last 12 months</span>
        </div>
      </div>
    </div>
  );
}
