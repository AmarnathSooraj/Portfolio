import { PROFILE, SOCIALS } from "@/data/profile";
import ContactForm from "./ContactForm";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Contact() {
  return (
    <Section
      id="contact"
      index="07"
      label="Contact"
      title="Let us build something sharp."
      description="Got a product idea, a role, or a team that needs a frontend and backend pair? Send a note and I will reply fast."
      className="border-t border-ink/20"
    >
      <div className="grid gap-8 sm:gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <div>
            <ul className="border-t border-ink/20">
              <li className="border-b border-ink/20 py-4">
                <p className="font-mono text-[0.82rem] tracking-[0.18em] text-ink-soft uppercase">
                  Email
                </p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="link-underline mt-1.5 inline-flex min-h-11 max-w-full items-center break-all text-base text-ink"
                >
                  {PROFILE.email}
                </a>
              </li>
              <li className="border-b border-ink/20 py-4">
                <p className="font-mono text-[0.82rem] tracking-[0.18em] text-ink-soft uppercase">
                  Phone
                </p>
                <a
                  href={`tel:+${PROFILE.whatsapp}`}
                  className="link-underline mt-1.5 inline-flex min-h-11 items-center text-base text-ink"
                >
                  {PROFILE.phone}
                </a>
              </li>
              <li className="border-b border-ink/20 py-4">
                <p className="font-mono text-[0.82rem] tracking-[0.18em] text-ink-soft uppercase">
                  Based in
                </p>
                <p className="mt-1.5 text-base text-ink">{PROFILE.location}</p>
              </li>
            </ul>

            <div className="mt-8">
              <p className="font-mono text-[0.82rem] tracking-[0.18em] text-ink-soft uppercase">
                Elsewhere
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {SOCIALS.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={social.label === "Email" ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center text-sm text-ink underline decoration-ink/30 underline-offset-[6px] transition-colors hover:decoration-ink"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="border-t border-ink/20 pt-5">
            <p className="font-mono text-[0.82rem] tracking-[0.18em] text-ink-soft uppercase">
              Send a message
            </p>
            <div className="mt-5">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
