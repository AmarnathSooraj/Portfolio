import { ABOUT_PARAGRAPHS, ABOUT_POINTS } from "@/data/about";
import { STATS } from "@/data/profile";
import CountUp from "./CountUp";
import Reveal from "./Reveal";
import Section from "./Section";

export default function About() {
  return (
    <Section
      id="about"
      index="01"
      label="About"
      title="Code that works, and reads like it."
      tone="dark"
      className="border-t border-on-dark/15 bg-ink"
    >
      <Reveal>
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
          <p className="font-serif text-[clamp(1.5rem,3.2vw,2.5rem)] leading-[1.25] text-on-dark">
            {ABOUT_PARAGRAPHS[0]}
          </p>

          <div className="flex flex-col justify-end gap-4">
            <span className="block h-px w-full bg-on-dark/20" />
            <p className="font-serif text-lg leading-relaxed text-on-dark/70">
              {ABOUT_PARAGRAPHS[1]}
            </p>
          </div>
        </div>
      </Reveal>

      <div className="mt-8 grid grid-cols-1 border-y border-on-dark/20 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat, i) => {
          const borders =
            i === 0
              ? ""
              : i === 1
                ? "border-t border-on-dark/15 sm:border-t-0 sm:border-l"
                : i === 2
                  ? "border-t border-on-dark/15 sm:border-l-0 sm:border-t lg:border-t-0 lg:border-l"
                  : "border-t border-on-dark/15 sm:border-t sm:border-l lg:border-t-0";

          const padding =
            i === 0
              ? "sm:pr-5 lg:pr-8"
              : i === 1
                ? "sm:pl-5 lg:px-8"
                : i === 2
                  ? "sm:pr-5 lg:px-8"
                  : "sm:pl-5 lg:pl-8";

          return (
            <Reveal key={stat.label} delay={i * 60}>
              <div
                className={`group flex h-full flex-row items-start gap-4 py-4 sm:py-5 lg:flex-col lg:gap-0 lg:py-6 ${borders} ${padding}`}
              >
                <p className="display w-16 shrink-0 text-[clamp(1.75rem,7.5vw,4.5rem)] leading-none text-on-dark transition-colors duration-300 group-hover:text-accent lg:w-auto lg:shrink">
                  <CountUp value={stat.value} />
                </p>
                <div className="min-w-0">
                  <p className="text-[0.8rem] leading-tight font-semibold text-on-dark sm:text-sm lg:mt-3">
                    {stat.label}
                  </p>
                  <p className="mt-1 max-w-[15rem] text-[0.85rem] leading-snug text-on-dark/65 sm:text-[0.9rem] lg:mt-1.5 lg:text-[0.95rem] lg:leading-relaxed">
                    {stat.note}
                  </p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 sm:mt-12 lg:grid-cols-3 lg:gap-x-12">
        {ABOUT_POINTS.map((point, i) => (
          <Reveal key={point.title} delay={i * 60}>
            <div className="h-full border-t border-on-dark/20 py-4 lg:pt-4 lg:pb-0">
              <div className="flex flex-row items-start gap-4 lg:block">
                <div className="flex w-28 shrink-0 items-baseline justify-between gap-2 lg:w-auto lg:gap-4">
                  <h3 className="display text-base leading-tight text-on-dark lg:text-xl">
                    {point.title}
                  </h3>
                  <span className="shrink-0 font-mono text-[0.65rem] text-on-dark/50 lg:text-[0.8rem]">
                    0{i + 1}
                  </span>
                </div>
                <p className="font-serif text-[0.9rem] leading-[1.5] text-on-dark/70 lg:mt-3 lg:text-[1.02rem] lg:leading-relaxed">
                  {point.body}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
