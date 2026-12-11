"use client";

/**
 * Client-side state for the Christmas tax promo.
 *
 * Pages are statically built, so whether the promo is running has to be
 * decided in the browser, not at build time. useSyncExternalStore gives a
 * stable `false` on the server (no hydration mismatch) and the real answer on
 * the client. Dismissing the banner is remembered per promo id; the cart nudge
 * ignores dismissal, because it is useful information, not an interruption.
 */
import { useSyncExternalStore } from "react";
import { HOLIDAY_TAX_PROMO, isHolidayTaxPromoActive } from "@/lib/content/promo";

const DISMISS_KEY = `shea-promo-dismissed:${HOLIDAY_TAX_PROMO.id}`;
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function readDismissed(): boolean {
  try {
    return window.localStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false; // storage blocked (private mode): just show the banner
  }
}

const serverFalse = () => false;

/** True while the promo window is open (client only). */
export function useHolidayPromoActive(): boolean {
  return useSyncExternalStore(subscribe, () => isHolidayTaxPromoActive(), serverFalse);
}

/** True when the banner should show: promo running and not dismissed. */
export function useHolidayBannerVisible(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => isHolidayTaxPromoActive() && !readDismissed(),
    serverFalse,
  );
}

export function dismissHolidayBanner() {
  try {
    window.localStorage.setItem(DISMISS_KEY, "1");
  } catch {
    /* ignore: it simply reappears next visit */
  }
  listeners.forEach((cb) => cb());
}
