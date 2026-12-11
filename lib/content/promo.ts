/**
 * Christmas 2026 promo: we cover the tax on orders of $60+.
 *
 * Shopify cannot switch tax off by order size, and a GST/HST registrant must
 * still charge and remit tax. So the promo is an AUTOMATIC Shopify discount
 * ("Christmas: we cover the tax", minimum purchase $60) sized so that the
 * discounted subtotal plus tax equals the sticker subtotal for the covered
 * rate: discount = rate / (1 + rate), rounded up so the shopper is never
 * charged a cent over. The client chose to cover the highest rate (15%) so the
 * claim holds in every province. Checkout therefore still shows a tax line; the copy
 * says so, so it never reads as a bait-and-switch.
 *
 * The banner, cart nudges and policies page all read this one object. The
 * date window is checked in the browser (pages are statically built), so the
 * banner switches itself off after Christmas without a redeploy. The Shopify
 * discount carries the same end date; change both together.
 */
/** Change this (and the Shopify discount) together. */
const DISCOUNT_PERCENT = 13.05;

export const HOLIDAY_TAX_PROMO = {
  id: "xmas-2026-tax",
  /** Minimum product subtotal, CAD. Shopify's minimum purchase is inclusive. */
  threshold: 60,
  /**
   * The tax rate the discount fully covers: 15%, the highest in Canada
   * (Atlantic HST), so no province pays above shelf price. Ontario (13%)
   * and lower-rate provinces come out slightly ahead.
   */
  coveredTaxRate: 0.15,
  /** The automatic discount configured in Shopify. 0.15 / 1.15 = 13.043%. */
  discountPercent: DISCOUNT_PERCENT,
  /** Inclusive start, exclusive end. Ends after Dec 25, Eastern time. */
  startsAt: "2026-12-10T21:00:00-05:00",
  endsAt: "2026-12-26T00:00:00-05:00",
  bar: {
    long: "Our Christmas gift: we cover the tax on orders of $60+ · Until Dec 25",
    /** The offer on its own, shown after the "Our Christmas gift:" lead-in. */
    offer: "we cover the tax on orders of $60+",
    short: "We cover the tax on $60+",
  },
  /** Short, scannable points for the details modal and the terms box. */
  highlights: [
    {
      title: "Orders of $60 or more",
      body: "Any Canadian order with a product subtotal of $60+ qualifies. No code needed.",
    },
    {
      title: `${DISCOUNT_PERCENT}% off at checkout`,
      body: "Applied automatically, sized so no province pays more than the shelf price.",
    },
    {
      title: "Until December 25",
      body: "Ends Christmas Day at 11:59 pm Eastern. Shop early for gifts.",
    },
  ],
  terms: [
    "From now until December 25 (11:59 pm Eastern), we cover the tax on Canadian orders with a product subtotal of $60 or more.",
    `It's applied automatically at checkout as a ${DISCOUNT_PERCENT}% discount, sized to the highest sales tax rate in Canada (15%), so in every province the products cost no more than the shelf price, and in most a little less. Checkout still shows a tax line because we're required to charge it; the discount is what pays for it.`,
    "Tax on the shipping charge isn't covered. The offer can't be combined with other discount codes.",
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
