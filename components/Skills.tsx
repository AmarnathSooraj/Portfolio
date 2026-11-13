import { ACHIEVEMENT, LANGUAGES, SKILL_GROUPS } from "@/data/skills";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Skills() {
  return (
    <Section
      index="03"
      label="Capabilities"
      title="The toolkit I reach for."
      description="Programming languages, frameworks and platforms - the exact stack behind the work."
      className="border-t border-ink/20"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-10 xl:grid-cols-3">
        {SKILL_GROUPS.map((group, i) => (
          <Reveal key={group.title} delay={i * 50}>
            <div className="flex h-full flex-row items-start justify-between gap-4 border-t border-ink/25 pt-4 pb-4 sm:block sm:pb-0">
              <div className="flex w-24 shrink-0 items-baseline justify-between gap-2 sm:w-auto sm:gap-4">
                <h3 className="display text-[0.9rem] leading-tight text-ink sm:text-lg">
                  {group.title}
                </h3>
                <span className="shrink-0 font-mono text-[0.65rem] text-ink-soft/60 sm:text-[0.8rem]">
                  0{i + 1}
                </span>
              </div>

              <div className="flex min-w-0 flex-1 flex-col items-end text-right sm:block sm:text-left">
                <p className="w-full font-mono text-[0.7rem] tracking-[0.12em] text-ink-soft uppercase sm:mt-2 sm:text-[0.8rem] sm:tracking-[0.14em]">
                  {group.caption}
                </p>

                <ul className="mt-2 flex w-full flex-wrap justify-end gap-x-4 gap-y-1 sm:mt-4 sm:justify-start sm:gap-x-5 sm:gap-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="text-[0.8rem] text-ink-soft sm:text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 border-t border-ink/20 pt-6 sm:mt-12 sm:pt-8 md:grid-cols-[1.4fr_1fr] md:gap-12">
        <Reveal>
          <div className="flex flex-row items-start justify-between gap-4 border-b border-ink/15 pb-6 md:block md:border-0 md:pb-0">
            <p className="w-24 shrink-0 pt-1 font-mono text-[0.72rem] tracking-[0.16em] text-ink-soft uppercase sm:text-[0.82rem] md:w-auto md:pt-0">
              Achievement
            </p>
            <div className="flex min-w-0 flex-1 flex-col items-end text-right md:block md:text-left">
              <p className="display text-[clamp(1.5rem,6vw,3rem)] leading-tight text-accent-deep md:mt-3 md:text-[clamp(1.75rem,4vw,3rem)]">
                {ACHIEVEMENT.title}
              </p>
              <p className="mt-2 max-w-md font-serif text-[0.95rem] leading-snug text-ink/80 sm:text-lg sm:leading-relaxed md:mt-3">
                {ACHIEVEMENT.body}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="flex flex-row items-start justify-between gap-4 pt-6 md:block md:pt-0">
            <p className="w-24 shrink-0 pt-1 font-mono text-[0.72rem] tracking-[0.16em] text-ink-soft uppercase sm:text-[0.82rem] md:w-auto md:pt-0">
              Languages
            </p>
            <ul className="flex flex-1 flex-wrap justify-end gap-x-4 gap-y-2 md:mt-3 md:justify-start md:gap-x-6">
              {LANGUAGES.map((language) => (
                <li
                  key={language}
                  className="text-sm text-ink underline decoration-ink/30 underline-offset-[6px]"
                >
                  {language}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
