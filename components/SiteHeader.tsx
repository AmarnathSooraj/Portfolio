"use client";

import { useEffect, useState } from "react";
import { PROFILE, SOCIALS } from "@/data/profile";

const LINKS = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "journey", label: "Journey" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" },
];
export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = LINKS.map((link) =>
        document.getElementById(link.id)
      ).filter((el): el is HTMLElement => Boolean(el));

      const current = sections.reduce<{ id: string; top: number } | null>(
        (acc, section) => {
          const top = section.getBoundingClientRect().top;
          if (top <= 140 && (!acc || top > acc.top)) {
            return { id: section.id, top };
          }
          return acc;
        },
        null
      );

      setActive(current?.id ?? "");
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const mq = window.matchMedia("(min-width: 768px)");
    const onResize = () => {
      if (mq.matches) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    mq.addEventListener("change", onResize);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onResize);
    };
  }, [open]);

  const github = SOCIALS.find((social) => social.label === "GitHub");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${open
        ? "border-b border-line bg-paper"
        : scrolled
          ? "border-b border-line bg-paper/85 backdrop-blur-xl"
          : "border-b border-transparent"
        }`}
    >
      <div className="shell flex h-16 items-center justify-between md:h-20">
        <a
          href="#top"
          className="group -m-1 flex items-center gap-3 p-1"
          onClick={() => setOpen(false)}
        >
          <span className=" text-md sm:text-lg md:text-xl xl:text-2xl font-bold tracking-tighter uppercase text-ink ">
            AMARNATH
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`relative px-3 py-2 font-mono text-[0.8rem] tracking-[0.14em] uppercase transition-colors ${active === link.id
                ? "text-ink"
                : "text-ink-soft hover:text-ink"
                }`}
            >
              {link.label}
              {active === link.id ? (
                <span className="absolute inset-x-4 -bottom-0.5 h-px bg-ink" />
              ) : null}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {github ? (
            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full border border-line px-4 py-2 text-[0.85rem] font-medium tracking-wide text-ink transition-colors hover:border-accent-deep hover:text-accent-deep sm:inline-flex"
            >
              GitHub
            </a>
          ) : null}

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="grid h-11 w-11 place-items-center rounded-full border border-line transition-colors hover:border-ink/40 md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-px w-full bg-ink transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"
                  }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-px w-full bg-ink transition-all duration-300 ${open ? "opacity-0" : "opacity-100"
                  }`}
              />
              <span
                className={`absolute left-0 h-px w-full bg-ink transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`fixed inset-x-0 top-16 z-40 h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain bg-paper transition-[opacity,visibility] duration-500 md:hidden ${open ? "visible opacity-100" : "invisible opacity-0 pointer-events-none"
          }`}
      >
        <nav className="shell flex min-h-full flex-col justify-between pt-10 pb-[max(2.5rem,env(safe-area-inset-bottom))]">
          <div className="flex flex-col gap-1">
            {LINKS.map((link, i) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="display group flex items-baseline gap-4 py-2 text-[clamp(2.25rem,10vw,3.5rem)] text-ink transition-colors hover:text-accent-deep"
              >
                <span className="font-mono text-[0.82rem] tracking-[0.16em] text-ink-soft">
                  0{i + 1}
                </span>
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-12 space-y-6 border-t border-ink/20 pt-8">
            <a
              href={PROFILE.resume}
              onClick={() => setOpen(false)}
              className="inline-flex w-fit rounded-full bg-ink px-6 py-3 text-sm font-semibold text-on-dark"
            >
              Download resume
            </a>

            <div className="flex flex-wrap gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.label === "Email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-11 items-center rounded-full border border-ink/25 px-4 py-2 text-[0.9rem] text-ink-soft"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
