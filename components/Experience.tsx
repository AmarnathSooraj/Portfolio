import { EDUCATION, EXPERIENCE } from "@/data/experience";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Experience() {
  return (
    <Section
      id="journey"
      index="05"
      label="Journey"
      title="Where I have been building."
      description="Client work, an internship and a production team - each one teaching me how real products get made."
      className="border-t border-ink/20"
    >
      <div className="grid gap-10 sm:gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <Reveal>
          <div className="relative pl-8">
            <span className="absolute top-2 bottom-2 left-0 w-px bg-ink/20" />

            {EXPERIENCE.map((role) => (
              <div key={role.role} className="group relative pb-9 last:pb-0">
                <span className="absolute top-2 -left-8 h-2 w-2 rotate-45 bg-ink/25 transition-colors duration-300 group-hover:bg-ink" />

                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-lg font-semibold text-ink md:text-xl">
                    {role.role}
                  </h3>
                  <span className="font-mono text-[0.8rem] tracking-[0.1em] text-ink-soft uppercase">
                    {role.period}
                  </span>
                </div>

                <p className="mt-1 text-sm text-ink-soft">{role.company}</p>

                <ul className="mt-4 max-w-xl space-y-2">
                  {role.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 font-serif text-[1.02rem] leading-relaxed text-ink/80"
                    >
                      <span className="mt-0.5 text-ink/35">-</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="border-t border-ink/20 pt-5">
            <p className="font-mono text-[0.82rem] tracking-[0.18em] text-ink-soft uppercase">
              Education
            </p>
            <div className="mt-5 space-y-5">
              {EDUCATION.map((item) => (
                <div key={item.degree}>
                  <h3 className="text-base font-semibold text-ink">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-sm text-ink-soft">{item.school}</p>
                  <p className="mt-1.5 font-mono text-[0.82rem] tracking-[0.1em] text-ink-soft uppercase">
                    {item.period}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
