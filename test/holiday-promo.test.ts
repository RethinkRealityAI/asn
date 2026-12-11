/**
 * Christmas "we cover the tax" promo (orders of $60+).
 *
 * Shopify cannot switch tax off by order size, and a GST/HST registrant must
 * still charge tax. So the promo is an automatic Shopify discount sized so the
 * discounted subtotal plus tax lands at (never above) the sticker subtotal.
 * These tests pin that math, the date window, and that the banner and cart
 * nudges all read one shared config instead of inlining their own copy.
 */
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  HOLIDAY_TAX_PROMO,
  isHolidayTaxPromoActive,
  holidayTaxProgress,
} from "@/lib/content/promo";

const ROOT = path.resolve(__dirname, "..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const cents = (n: number) => Math.round(n * 100) / 100;

describe("HOLIDAY_TAX_PROMO window", () => {
  it("is active during the promo and off after Christmas Day (Eastern time)", () => {
    expect(isHolidayTaxPromoActive(new Date("2026-12-15T12:00:00-05:00"))).toBe(true);
    expect(isHolidayTaxPromoActive(new Date("2026-12-25T23:59:00-05:00"))).toBe(true);
    expect(isHolidayTaxPromoActive(new Date("2026-12-26T00:00:00-05:00"))).toBe(false);
    expect(isHolidayTaxPromoActive(new Date("2026-12-01T12:00:00-05:00"))).toBe(false);
    expect(isHolidayTaxPromoActive(new Date("2026-12-10T21:30:00-05:00"))).toBe(true);
  });
});

describe("holidayTaxProgress", () => {
  it("qualifies at exactly the threshold (Shopify's minimum is inclusive)", () => {
    expect(holidayTaxProgress(HOLIDAY_TAX_PROMO.threshold)).toEqual({ qualifies: true, remaining: 0 });
  });
  it("reports how much more is needed below the threshold", () => {
    const p = holidayTaxProgress(HOLIDAY_TAX_PROMO.threshold - 0.01);
    expect(p.qualifies).toBe(false);
    expect(p.remaining).toBeCloseTo(0.01, 2);
  });
  it("never reports a negative remainder", () => {
    expect(holidayTaxProgress(500).remaining).toBe(0);
  });
});

describe("discount math", () => {
  it("brings the target-rate total to the sticker price, never above, within 0.1%", () => {
    const pct = HOLIDAY_TAX_PROMO.discountPercent / 100;
    const rate = HOLIDAY_TAX_PROMO.coveredTaxRate;
    for (let s = HOLIDAY_TAX_PROMO.threshold; s <= 1000; s += 0.37) {
      const sub = cents(s);
      const discounted = cents(sub - cents(sub * pct));
      const total = cents(discounted + cents(discounted * rate));
      expect(total).toBeLessThanOrEqual(sub);
      expect(total).toBeGreaterThanOrEqual(cents(sub * 0.999));
    }
  });
});

describe("promo copy", () => {
  it("names the threshold, the tax and the end date", () => {
    const all = `${HOLIDAY_TAX_PROMO.bar.long} ${HOLIDAY_TAX_PROMO.bar.short}`;
    expect(all).toContain("$60");
    expect(all.toLowerCase()).toContain("tax");
    expect(HOLIDAY_TAX_PROMO.bar.long).toMatch(/Dec 25/);
  });
  it("is honest that it is a discount and that shipping tax still applies", () => {
    const terms = HOLIDAY_TAX_PROMO.terms.join(" ").toLowerCase();
    expect(terms).toContain("discount");
    expect(terms).toContain("shipping");
    expect(terms).toContain(`${HOLIDAY_TAX_PROMO.discountPercent}%`);
  });
});

describe("one source of truth", () => {
  it("the header, cart drawer and cart page use the shared promo components", () => {
    expect(read("components/chrome/Header.tsx")).toContain("HolidayPromoBar");
    expect(read("components/cart/CartDrawer.tsx")).toContain("HolidayTaxNudge");
    expect(read("app/cart/CartPageClient.tsx")).toContain("HolidayTaxNudge");
  });
  it("the policies page carries the terms from the shared config", () => {
    expect(read("app/policies/page.tsx")).toContain("HOLIDAY_TAX_PROMO");
  });
});

describe("festive round 2", () => {
  it("the banner opens a details modal instead of sending people to another page", () => {
    const bar = read("components/promo/HolidayPromoBar.tsx");
    expect(bar).toContain("HolidayOfferDialog");
    expect(bar).not.toContain('href="/policies#holiday-offer"');
  });
  it("the modal reads the shared config and links to the full fine print", () => {
    const dlg = read("components/promo/HolidayOfferDialog.tsx");
    expect(dlg).toContain("HOLIDAY_TAX_PROMO");
    expect(dlg).toContain("/policies#holiday-offer");
  });
  it("has short highlights for the modal and terms box", () => {
    expect(HOLIDAY_TAX_PROMO.highlights.length).toBeGreaterThanOrEqual(3);
    const text = HOLIDAY_TAX_PROMO.highlights.map((h) => `${h.title} ${h.body}`).join(" ");
    expect(text).toContain("$60");
    expect(text).toContain(`${HOLIDAY_TAX_PROMO.discountPercent}%`);
  });
  it("the homepage plays a short snowfall that honours reduced motion", () => {
    expect(read("app/page.tsx")).toContain("HolidaySnowfall");
    const snow = read("components/promo/HolidaySnowfall.tsx");
    expect(snow).toContain("usePrefersReducedMotion");
    const ms = Number(snow.match(/SNOW_MS\s*=\s*([\d_]+)/)?.[1].replace(/_/g, ""));
    expect(ms).toBeGreaterThan(0);
    expect(ms).toBeLessThanOrEqual(6000);
  });
});
