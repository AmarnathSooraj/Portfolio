import { PROFILE } from "@/data/profile";
import Reveal from "./Reveal";
import Section from "./Section";

const SIGNALS = [
  {
    label: "Currently",
    value: "Freelance Web Developer",
    note: "MadeWebs - architecting end-to-end client web applications.",
  },
  {
    label: "Building",
    value: "Web & mobile apps",
    note: "Web applications, mobile apps, REST APIs and authentication systems.",
  },
  {
    label: "Based in",
    value: PROFILE.location,
    note: "Working remotely with teams anywhere.",
  },
];

export default function Now() {
  return (
    <Section
      index="02"
      label="Right now"
      title="What I am into today."
      className="border-t border-ink/20"
    >
      <div className="grid gap-px border-y border-ink/20 sm:grid-cols-3">
        {SIGNALS.map((signal, i) => (
          <Reveal key={signal.label} delay={i * 70}>
            <div className="border-b border-ink/15 py-5 last:border-b-0 sm:border-b-0 sm:py-6 sm:px-6 sm:first:pl-0 sm:last:pr-0">
              <p className="font-mono text-[0.82rem] tracking-[0.18em] text-ink-soft uppercase">
                {signal.label}
              </p>
              <h3 className="display mt-3 text-[clamp(1.5rem,2.6vw,2rem)] text-ink">
                {signal.value}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-soft">
                {signal.note}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
