"use client";

/**
 * The Christmas offer's full terms on /policies (the modal's "Read the
 * full fine print" link lands here). A festive card: evergreen header with
 * the offer and three highlight chips, then the plain-language terms.
 * Rendered only while the offer runs, so expired terms never linger.
 */
import { HOLIDAY_TAX_PROMO } from "@/lib/content/promo";
import { useHolidayPromoActive } from "./useHolidayPromo";
import { GiftIcon, Holly, SNOW_TEXTURE, Twinkle } from "./FestiveDecor";

export function HolidayOfferTerms({ terms }: { terms: readonly string[] }) {
  const active = useHolidayPromoActive();
  if (!active) return null;
  return (
    <section
      id="holiday-offer"
      aria-labelledby="holiday-offer-title"
      className="scroll-mt-36 overflow-hidden rounded-[28px] bg-white shadow-[0_18px_50px_rgba(42,30,20,0.12)] ring-1 ring-espresso/8"
    >
      <div
        className="relative overflow-hidden px-6 pb-6 pt-7 text-white sm:px-8"
        style={{
          backgroundImage: `${SNOW_TEXTURE}, linear-gradient(135deg,#1F5C3A,#2F7D4F 55%,#24683F)`,
          backgroundSize: "26px 26px, 38px 38px, 30px 30px, 100% 100%",
        }}
      >
        <Holly className="absolute -right-1 top-3 h-12 w-16" flip />
        <Twinkle className="absolute right-24 top-5 h-3 w-3" />
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-white/12 ring-1 ring-white/25">
            <GiftIcon className="h-6 w-6" />
          </span>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream">
            Christmas offer
          </p>
        </div>
        <h2 id="holiday-offer-title" className="mt-3 max-w-md font-display text-2xl font-semibold leading-tight sm:text-[1.75rem]">
          Our gift to you: {HOLIDAY_TAX_PROMO.discountPercent}% off
        </h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {HOLIDAY_TAX_PROMO.highlights.map((h) => (
            <li key={h.title} className="rounded-full bg-white/14 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/25">
              {h.title}
            </li>
          ))}
        </ul>
      </div>
      {/* Candy-stripe seam */}
      <div aria-hidden="true" className="h-[3px]" style={{ backgroundImage: "repeating-linear-gradient(135deg,#D5372A 0 8px,#F5ECDA 8px 16px)" }} />
      <div className="space-y-4 px-6 py-6 text-base leading-relaxed text-espresso/75 sm:px-8">
        {terms.map((t, i) => (
          <p key={i}>{t}</p>
        ))}
      </div>
    </section>
  );
}
