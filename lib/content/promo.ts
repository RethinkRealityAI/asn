/**
 * Christmas 2026 promo: 10% off orders of $60+.
 *
 * Backed by an AUTOMATIC Shopify discount (10% off the order, minimum purchase
 * $60, Canada market, no code). It replaced the earlier tax-matching
 * version on 2026-12-12 at the client's request: a plain percentage is easier
 * to understand and avoids any implication that tax isn't charged. Tax and
 * shipping are calculated normally on the discounted total.
 *
 * The banner, cart nudges and policies page all read this one object. The
 * date window is checked in the browser (pages are statically built), so the
 * banner switches itself off after Christmas without a redeploy. The Shopify
 * discount carries the same end date; change both together.
 */
/** Change this (and the Shopify discount) together. */
const DISCOUNT_PERCENT = 10;

export const HOLIDAY_TAX_PROMO = {
  /** New id so anyone who dismissed the old tax banner sees the new offer. */
  id: "xmas-2026-10off",
  /** Minimum product subtotal, CAD. Shopify's minimum purchase is inclusive. */
  threshold: 60,
  /** The automatic discount configured in Shopify. */
  discountPercent: DISCOUNT_PERCENT,
  /** Inclusive start, exclusive end. Ends after Dec 25, Eastern time. */
  startsAt: "2026-12-10T21:00:00-05:00",
  endsAt: "2026-12-26T00:00:00-05:00",
  bar: {
    long: `Our Christmas gift: ${DISCOUNT_PERCENT}% off orders of $60+ · Until Dec 25`,
    /** The offer on its own, shown after the "Our Christmas gift:" lead-in. */
    offer: `${DISCOUNT_PERCENT}% off orders of $60+`,
    short: `${DISCOUNT_PERCENT}% off orders $60+`,
  },
  /** Short, scannable points for the details modal and the terms box. */
  highlights: [
    {
      title: "Orders of $60 or more",
      body: "Any Canadian order with a product subtotal of $60+ qualifies.",
    },
    {
      title: `${DISCOUNT_PERCENT}% off, automatically`,
      body: "No code needed. The discount comes off at checkout.",
    },
    {
      title: "Until December 25",
      body: "Ends Christmas Day at 11:59 pm Eastern. Shop early for gifts.",
    },
  ],
  terms: [
    `From now until December 25 (11:59 pm Eastern), get ${DISCOUNT_PERCENT}% off Canadian orders with a product subtotal of $60 or more.`,
    "The discount is applied automatically at checkout; no code is needed. Shipping and sales tax are calculated as usual on the discounted total.",
    "The offer can't be combined with other discount codes.",
  ],
} as const;

export function isHolidayTaxPromoActive(now: Date = new Date()): boolean {
  const t = now.getTime();
  return (
    t >= new Date(HOLIDAY_TAX_PROMO.startsAt).getTime() &&
    t < new Date(HOLIDAY_TAX_PROMO.endsAt).getTime()
  );
}

export function holidayTaxProgress(subtotal: number): {
  qualifies: boolean;
  remaining: number;
} {
  const remaining = Math.max(
    0,
    Math.round((HOLIDAY_TAX_PROMO.threshold - subtotal) * 100) / 100,
  );
  return { qualifies: remaining === 0, remaining };
}
