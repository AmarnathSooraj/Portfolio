import { PROFILE, SOCIALS } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-ink/20 py-10 sm:py-12 md:py-16">
      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="display text-[clamp(2rem,6vw,3.5rem)] leading-none text-ink">
              {PROFILE.name}
            </p>
            <p className="mt-4 max-w-sm font-serif text-[1.05rem] leading-relaxed text-ink/75">
              Full-stack developer building modern web products from Kerala,
              India.
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target={social.label === "Email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm text-ink underline decoration-ink/30 underline-offset-[6px] transition-colors hover:decoration-ink sm:min-h-0"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-ink/20 pt-5 font-mono text-[0.82rem] text-ink-soft/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.name}
          </p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-ink" />
            Built with Artavion
          </p>
        </div>
      </div>
    </footer>
  );
}
