"use client";

/**
 * HolidaySnowfall: a quick, one-off snowfall over the homepage.
 *
 * Plays once per browser session while the Christmas promo runs, lasts about
 * five seconds, then fades and unmounts. It is purely decorative: aria-hidden,
 * pointer-events none, and it sits under the header so it never blocks a
 * click. Skipped entirely under prefers-reduced-motion.
 *
 * Flakes are cream with a soft warm shadow plus a few green and marigold
 * ones, so they read on the white page as well as over product imagery.
 */
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/motion/use-reduced-motion";
import { useHolidayPromoActive } from "./useHolidayPromo";

/** Total run time, ms (fall + fade). */
const SNOW_MS = 5_000;
const FLAKES = 46;
const SESSION_KEY = "shea-snow-played";

type Flake = { left: number; size: number; delay: number; dur: number; drift: number; color: string; blur: boolean };

function makeFlakes(): Flake[] {
  const colors = ["#FFFFFF", "#FFFFFF", "#FFFFFF", "#F5ECDA", "#2F7D4F", "#EBA52C"];
  return Array.from({ length: FLAKES }, () => ({
    left: Math.random() * 100,
    size: 8 + Math.random() * 11,
    delay: Math.random() * 1400,
    dur: 2600 + Math.random() * 1800,
    drift: (Math.random() - 0.5) * 120,
    color: colors[Math.floor(Math.random() * colors.length)],
    blur: Math.random() < 0.25,
  }));
}

export function HolidaySnowfall() {
  const active = useHolidayPromoActive();
  const reduced = usePrefersReducedMotion();
  const [flakes, setFlakes] = useState<Flake[] | null>(null);

  useEffect(() => {
    if (!active || reduced) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* storage blocked: still play once for this page view */
    }
    // Defer one frame so the flakes start after first paint.
    const raf = requestAnimationFrame(() => setFlakes(makeFlakes()));
    const done = window.setTimeout(() => setFlakes(null), SNOW_MS);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(done);
    };
  }, [active, reduced]);

  if (!flakes) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      style={{ animation: `shea-snow-fade ${SNOW_MS}ms ease-in forwards` }}
    >
      <style>{`
        @keyframes shea-snow-fall {
          from { transform: translate3d(0,-10vh,0) rotate(0deg); }
          to   { transform: translate3d(var(--drift),110vh,0) rotate(220deg); }
        }
        @keyframes shea-snow-fade { 0%,70% { opacity: 1 } 100% { opacity: 0 } }
      `}</style>
      {flakes.map((f, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="absolute top-0"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            filter: f.color === "#FFFFFF" || f.color === "#F5ECDA"
              ? "drop-shadow(0 1px 2px rgba(42,30,20,.28))"
              : f.blur ? "blur(.5px)" : undefined,
            opacity: f.blur ? 0.7 : 0.95,
            animation: `shea-snow-fall ${f.dur}ms linear ${f.delay}ms both`,
            ["--drift" as string]: `${f.drift}px`,
          }}
        >
          <g stroke={f.color} strokeWidth="2.2" strokeLinecap="round" fill="none">
            <path d="M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10" />
            <path d="M12 2l-2.5 2.5M12 2l2.5 2.5M12 22l-2.5-2.5M12 22l2.5-2.5" />
          </g>
        </svg>
      ))}
    </div>
  );
}
