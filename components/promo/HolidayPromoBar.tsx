"use client";

/**
 * HolidayPromoBar: the festive strip at the very top of the header.
 *
 * While the Christmas tax promo runs it shows the offer on an evergreen band
 * with a soft snow texture, holly and a twinkling star. It is a little taller
 * than the everyday strip, so it publishes the extra height as the
 * --promo-extra CSS variable, which <main> adds to its top padding; content
 * under the fixed header is never covered. "See details" opens a festive
 * modal (no page change). Dismissing swaps the everyday brand line back in,
 * resets the variable, and is remembered for the rest of the promo.
 *
 * Contrast: white and cream text on #2F7D4F and darker clear AA (~5:1+).
 */
import { useEffect, useState, type ReactNode } from "react";
import { HOLIDAY_TAX_PROMO } from "@/lib/content/promo";
import { useHolidayBannerVisible, dismissHolidayBanner } from "./useHolidayPromo";
import { HolidayOfferDialog } from "./HolidayOfferDialog";
import { GiftIcon, Holly, SNOW_TEXTURE, Twinkle } from "./FestiveDecor";

/** Extra height over the everyday strip (32px -> 44px). */
const EXTRA_PX = 12;

export function HolidayPromoBar({ children }: { children: ReactNode }) {
  const visible = useHolidayBannerVisible();
  const [detailsOpen, setDetailsOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (visible) root.style.setProperty("--promo-extra", `${EXTRA_PX}px`);
    else root.style.removeProperty("--promo-extra");
    return () => {
      root.style.removeProperty("--promo-extra");
    };
  }, [visible]);

  if (!visible) {
    return <div className="relative z-10 bg-espresso text-cream">{children}</div>;
  }

  return (
    <div
      role="region"
      aria-label="Christmas offer"
      className="relative z-10 overflow-hidden text-white"
      style={{
        backgroundImage: `${SNOW_TEXTURE}, linear-gradient(90deg,#1F5C3A,#2F7D4F 30%,#2F7D4F 70%,#1F5C3A)`,
        backgroundSize: "28px 28px, 41px 41px, 33px 33px, 100% 100%",
      }}
    >
      {/* Candy-stripe hairline along the bottom edge */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[3px]"
        style={{ backgroundImage: "repeating-linear-gradient(135deg,#D5372A 0 8px,#F5ECDA 8px 16px)" }}
      />
      <Holly className="pointer-events-none absolute -left-2 top-1/2 hidden h-8 w-12 -translate-y-1/2 sm:block" />
      <Holly className="pointer-events-none absolute -right-2 top-1/2 hidden h-8 w-12 -translate-y-1/2 sm:block" flip />

      <div className="relative mx-auto flex h-11 max-w-7xl items-center justify-center gap-2.5 px-11 sm:px-14">
        <GiftIcon className="h-5 w-5 flex-none" />
        <p className="truncate text-[13px] font-medium leading-none sm:text-sm">
          <span className="hidden sm:inline">
            <span className="font-semibold text-cream">Our Christmas gift:</span>{" "}
            {HOLIDAY_TAX_PROMO.bar.offer}
            <span className="text-white/75"> · Until Dec 25</span>
          </span>
          <span className="font-semibold sm:hidden">{HOLIDAY_TAX_PROMO.bar.short}</span>
        </p>
        <Twinkle className="hidden h-3 w-3 flex-none sm:block" />
        <button
          type="button"
          onClick={() => setDetailsOpen(true)}
          className="flex-none rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/35 transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
        >
          <span className="hidden sm:inline">See details</span>
          <span className="sm:hidden">Details</span>
        </button>
        <button
          type="button"
          onClick={dismissHolidayBanner}
          aria-label="Dismiss Christmas offer banner"
          className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-white/85 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold sm:right-9"
        >
          <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M2 2l8 8M10 2l-8 8" />
          </svg>
        </button>
      </div>

      <HolidayOfferDialog open={detailsOpen} onOpenChange={setDetailsOpen} />
    </div>
  );
}
