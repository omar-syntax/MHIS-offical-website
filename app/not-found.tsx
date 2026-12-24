import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | MHIS",
  description: "The page you requested could not be found on the Manaret Heliopolis International School website.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main id="main-content" className="bg-brand-wash px-5 py-24 text-ink">
      <div className="mx-auto max-w-[760px] text-center">
        <p className="font-ui text-sm font-semibold uppercase tracking-[0.2em] text-brand-strong">404</p>
        <h1 className="mt-4 font-display text-[clamp(2.5rem,6vw,4rem)] font-normal leading-[1.08]">
          Page Not Found
        </h1>
        <p className="mx-auto mt-6 max-w-[560px] font-body text-lg leading-relaxed text-ink-muted">
          We could not find the page you were looking for. It may have moved, or the link may be out of date.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="bg-brand-strong px-7 py-3 font-ui text-sm font-semibold text-on-brand no-underline transition-colors hover:bg-brand"
          >
            Return to Homepage
          </Link>
          <Link
            href="/connect/contact/"
            className="border border-brand-strong px-7 py-3 font-ui text-sm font-semibold text-brand-strong no-underline transition-colors hover:bg-brand-wash"
          >
            Contact MHIS
          </Link>
        </div>
      </div>
    </main>
  );
}
