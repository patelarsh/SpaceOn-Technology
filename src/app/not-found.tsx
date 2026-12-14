import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[72dvh] max-w-4xl flex-col items-start justify-center px-4 py-32 sm:px-6 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#10E8A3]">
        HTTP 404 / Route Not Found
      </p>
      <h1 className="mt-4 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-none text-[#F4F6F5]">
        This endpoint does not exist.
      </h1>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-[#9BA8A2]">
        The requested page may have moved or the URL contains a typo. Return to the main
        engineering overview or explore our services and case studies.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-lg bg-[#10E8A3] px-5 py-2.5 text-sm font-semibold text-[#050C09] hover:bg-[#34F5B6]"
        >
          Back to Home
        </Link>
        <Link
          href="/services"
          className="inline-flex min-h-[44px] items-center rounded-lg border border-[#1F2E27] bg-[#0B1410] px-5 py-2.5 text-sm font-medium text-[#F4F6F5] hover:border-[#10E8A3]"
        >
          Browse Services
        </Link>
        <Link
          href="/contact"
          className="inline-flex min-h-[44px] items-center rounded-lg border border-[#1F2E27] bg-[#0B1410] px-5 py-2.5 text-sm font-medium text-[#F4F6F5] hover:border-[#10E8A3]"
        >
          Contact SpaceOn
        </Link>
      </div>
    </section>
  );
}
