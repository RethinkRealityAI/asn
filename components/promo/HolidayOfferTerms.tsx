"use client";

/**
 * The Christmas tax offer's terms on /policies (the banner's "Details" link
 * lands here). Rendered only while the offer runs, so the page never carries
 * expired terms after Christmas.
 */
import { useHolidayPromoActive } from "./useHolidayPromo";

export function HolidayOfferTerms({ terms }: { terms: readonly string[] }) {
  const active = useHolidayPromoActive();
  if (!active) return null;
  return (
    <div id="holiday-offer" className="scroll-mt-32 rounded-2xl border border-green/25 bg-green/5 p-6">
      <h2 className="font-display text-2xl font-semibold text-espresso">
        Christmas offer: we cover the tax
      </h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-espresso/75">
        {terms.map((t, i) => (
          <p key={i}>{t}</p>
        ))}
      </div>
    </div>
  );
}
