"use client";

/**
 * HolidayTaxNudge: cart-side companion to the Christmas tax banner.
 *
 * Below the $60 threshold it says how much more unlocks the offer, with a
 * progress bar; at or above it, it confirms the shopper qualifies and that the
 * saving comes off at checkout (so the tax line they will still see there is
 * not a surprise). Renders nothing outside the promo window.
 */
import { HOLIDAY_TAX_PROMO, holidayTaxProgress } from "@/lib/content/promo";
import { useHolidayPromoActive } from "./useHolidayPromo";

const money = (n: number) =>
  new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format(n);

export function HolidayTaxNudge({ subtotal }: { subtotal: number }) {
  const active = useHolidayPromoActive();
  if (!active) return null;

  const { qualifies, remaining } = holidayTaxProgress(subtotal);
  const pct = Math.min(100, Math.round((subtotal / HOLIDAY_TAX_PROMO.threshold) * 100));

  return (
    <div
      aria-live="polite"
      className="rounded-xl border border-green/25 bg-green/5 px-3.5 py-3"
    >
      {qualifies ? (
        <p className="font-body text-[13px] leading-snug text-espresso">
          <span className="font-semibold text-green">You&apos;ve unlocked it: we cover the tax.</span>{" "}
          A {HOLIDAY_TAX_PROMO.discountPercent}% Christmas discount comes off automatically at checkout.
        </p>
      ) : (
        <>
          <p className="font-body text-[13px] leading-snug text-espresso">
            Add <span className="font-semibold text-green">{money(remaining)}</span> more and we&apos;ll cover the tax.
          </p>
          <div
            role="progressbar"
            aria-label="Progress to the tax-covered threshold"
            aria-valuemin={0}
            aria-valuemax={HOLIDAY_TAX_PROMO.threshold}
            aria-valuenow={Math.min(subtotal, HOLIDAY_TAX_PROMO.threshold)}
            className="mt-2 h-1.5 overflow-hidden rounded-full bg-green/15"
          >
            <div className="h-full rounded-full bg-green" style={{ width: `${pct}%` }} />
          </div>
        </>
      )}
    </div>
  );
}
