"use client";

/**
 * HolidayTaxNudge: cart-side companion to the Christmas 10% off banner.
 *
 * Below the $60 threshold it says how much more unlocks the offer, with a
 * progress bar; at or above it, it confirms the shopper qualifies and that the
 * saving comes off at checkout automatically. Renders nothing outside the
 * promo window.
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
          <span className="font-semibold text-green">You&apos;ve unlocked {HOLIDAY_TAX_PROMO.discountPercent}% off.</span>{" "}
          Your Christmas discount comes off automatically at checkout.
        </p>
      ) : (
        <>
          <p className="font-body text-[13px] leading-snug text-espresso">
            Add <span className="font-semibold text-green">{money(remaining)}</span> more to get {HOLIDAY_TAX_PROMO.discountPercent}% off.
          </p>
          <div
            role="progressbar"
            aria-label={`Progress to ${HOLIDAY_TAX_PROMO.discountPercent}% off`}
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
