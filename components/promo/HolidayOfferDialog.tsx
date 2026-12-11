"use client";

/**
 * HolidayOfferDialog: the festive "details" modal the banner opens.
 *
 * Keeps shoppers on the page they were browsing (a separate page broke their
 * flow), states the offer in three scannable points, keeps the honest fine
 * print short, and links to the full terms on /policies for anyone who wants
 * them. Built on the shared Base UI dialog, so focus trapping, Escape to close
 * and focus return come for free.
 */
import Link from "next/link";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { HOLIDAY_TAX_PROMO } from "@/lib/content/promo";
import { GiftIcon, Holly, SNOW_TEXTURE, Twinkle } from "./FestiveDecor";

export function HolidayOfferDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[calc(100svh-2rem)] gap-0 overflow-y-auto rounded-[28px] bg-white p-0 text-espresso shadow-[0_30px_80px_rgba(42,30,20,0.28)] ring-0 sm:max-w-lg"
      >
        {/* Festive header */}
        <div
          className="relative overflow-hidden bg-gradient-to-br from-[#1F5C3A] via-green to-[#24683F] px-6 pb-7 pt-8 text-center text-white"
          style={{ backgroundImage: `${SNOW_TEXTURE}, linear-gradient(135deg,#1F5C3A,#2F7D4F 55%,#24683F)`, backgroundSize: "26px 26px, 38px 38px, 30px 30px, 100% 100%" }}
        >
          <Holly className="absolute -left-1 top-3 h-10 w-14 opacity-90" />
          <Twinkle className="absolute left-[22%] top-6 h-3 w-3" />
          <Twinkle className="absolute right-[24%] top-10 h-2.5 w-2.5 [animation-delay:600ms]" />

          <span className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-white/12 ring-1 ring-white/25">
            <GiftIcon className="h-8 w-8" />
          </span>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream">
            Our Christmas gift to you
          </p>
          <DialogTitle className="mt-2 font-display text-[1.75rem] font-semibold leading-tight text-white sm:text-3xl">
            We cover the tax on orders of ${HOLIDAY_TAX_PROMO.threshold}+
          </DialogTitle>

          <DialogClose
            aria-label="Close"
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
          >
            <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M2 2l8 8M10 2l-8 8" />
            </svg>
          </DialogClose>
        </div>

        {/* Highlights */}
        <div className="space-y-3 px-6 pt-6">
          <DialogDescription className="sr-only">
            How the Christmas tax offer works, and its terms.
          </DialogDescription>
          {HOLIDAY_TAX_PROMO.highlights.map((h, i) => (
            <div key={h.title} className="flex gap-3 rounded-2xl border border-espresso/8 bg-[#FCFAF6] p-3.5">
              <span
                aria-hidden="true"
                className={[
                  "flex h-8 w-8 flex-none items-center justify-center rounded-full font-display text-sm font-semibold",
                  i === 0 ? "bg-green/12 text-green" : i === 1 ? "bg-marigold/20 text-[#8A5A0B]" : "bg-clay/12 text-clay",
                ].join(" ")}
              >
                {i + 1}
              </span>
              <div>
                <p className="font-display text-[15px] font-semibold leading-snug text-espresso">{h.title}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-espresso/70">{h.body}</p>
              </div>
            </div>
          ))}

          <p className="px-1 pt-1 text-xs leading-relaxed text-espresso/60">
            Checkout still shows a tax line because we&apos;re required to charge it; the discount is
            what pays for it. Tax on shipping isn&apos;t covered, and the offer can&apos;t be combined
            with other discount codes.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse items-center gap-3 px-6 pb-6 pt-5 sm:flex-row sm:justify-between">
          <Link
            href="/policies#holiday-offer"
            onClick={() => onOpenChange(false)}
            className="rounded-sm text-sm font-medium text-espresso/70 underline underline-offset-4 hover:text-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
          >
            Read the full fine print
          </Link>
          <Link
            href="/shop"
            onClick={() => onOpenChange(false)}
            className="inline-flex w-full items-center justify-center rounded-full bg-clay px-6 py-3 font-display text-sm font-semibold text-white shadow-[0_8px_20px_rgba(210,78,43,0.3)] transition hover:bg-[#B9411F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold focus-visible:ring-offset-2 sm:w-auto"
          >
            Start gift shopping
          </Link>
        </div>
      </DialogContent>
    </Dialog>
  );
}
