import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-paper px-6 py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-white/45 blur-[150px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grid-lines opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
      />

      <div className="relative w-full max-w-2xl text-center">
        <p className="eyebrow justify-center">Error 404</p>
        <h1 className="display mt-6 text-[clamp(4rem,18vw,11rem)] text-ink">
          Lost<span className="text-accent-deep">.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-ink-soft">
          This page does not exist. The link may be broken, or the page may have
          moved somewhere else.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-on-dark transition-transform duration-300 hover:-translate-y-0.5"
          >
            Back to home
          </Link>
          <Link
            href="/#work"
            className="rounded-full border border-ink/30 px-7 py-3.5 text-sm font-medium text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-on-dark"
          >
            See selected work
          </Link>
        </div>
      </div>
    </main>
  );
}
