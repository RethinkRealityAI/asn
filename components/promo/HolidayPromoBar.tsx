"use client";

/**
 * HolidayPromoBar: the slim strip at the very top of the header.
 *
 * While the Christmas tax promo runs it shows the offer on green (the brand's
 * festive pairing with clay red, and white text on #2F7D4F clears AA at ~5:1).
 * It is the same height as the everyday strip it replaces, so showing or
 * dismissing it never shifts the page. Dismissing it swaps the everyday
 * brand line back in and is remembered for the rest of the promo.
 */
import type { ReactNode } from "react";
import Link from "next/link";
import { HOLIDAY_TAX_PROMO } from "@/lib/content/promo";
import { useHolidayBannerVisible, dismissHolidayBanner } from "./useHolidayPromo";

export function HolidayPromoBar({ children }: { children: ReactNode }) {
  const visible = useHolidayBannerVisible();

  if (!visible) {
    return <div className="relative z-10 bg-espresso text-cream">{children}</div>;
  }

  return (
    <div
      role="region"
      aria-label="Christmas offer"
      className="relative z-10 bg-green text-white"
    >
      <div className="relative mx-auto max-w-7xl px-10 py-2">
        <p className="truncate text-center text-[10px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em]">
          <span aria-hidden="true" className="mr-1.5 text-marigold">✦</span>
          <span className="hidden sm:inline">{HOLIDAY_TAX_PROMO.bar.long}</span>
          <span className="sm:hidden">{HOLIDAY_TAX_PROMO.bar.short}</span>
          <span aria-hidden="true">&nbsp;·&nbsp;</span>
          <Link
            href="/policies#holiday-offer"
            className="underline underline-offset-2 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold rounded-sm"
          >
            Details
          </Link>
        </p>
        <button
          type="button"
          onClick={dismissHolidayBanner}
          aria-label="Dismiss Christmas offer banner"
          className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
        >
          <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M2 2l8 8M10 2l-8 8" />
          </svg>
        </button>
      </div>
    </div>
  );
}
