/**
 * Festive decoration shared by the promo banner, details modal and terms box.
 * Pure SVG/CSS in the Sun & Soil palette (green, marigold, leaf red, cream);
 * nothing here moves except the optional twinkle, which is disabled under
 * prefers-reduced-motion via motion-safe.
 */

/** A faint snowflake-dot texture to lay over a green surface. */
export const SNOW_TEXTURE =
  "radial-gradient(circle at 20% 30%, rgba(255,255,255,.22) 1.2px, transparent 1.6px)," +
  "radial-gradient(circle at 70% 65%, rgba(255,255,255,.16) 1px, transparent 1.4px)," +
  "radial-gradient(circle at 45% 85%, rgba(255,255,255,.12) 1.4px, transparent 1.8px)";

/** Holly sprig: two cream leaves and three leaf-red berries. */
export function Holly({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 32"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path d="M24 18 C16 6 6 8 2 12 C7 13 8 17 6 21 C12 18 17 21 24 18Z" fill="#F5ECDA" opacity=".92" />
      <path d="M24 18 C32 6 42 8 46 12 C41 13 40 17 42 21 C36 18 31 21 24 18Z" fill="#F5ECDA" opacity=".78" />
      <path d="M24 18 C16 6 6 8 2 12" stroke="#2F7D4F" strokeWidth=".8" fill="none" opacity=".5" />
      <circle cx="21" cy="21" r="3.2" fill="#D5372A" />
      <circle cx="27" cy="21.5" r="3" fill="#D24E2B" />
      <circle cx="24" cy="25.5" r="3.1" fill="#D5372A" />
      <circle cx="20.2" cy="20" r=".9" fill="#fff" opacity=".7" />
    </svg>
  );
}

/** Four-point twinkle star in marigold. */
export function Twinkle({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className={`motion-safe:animate-pulse ${className}`}>
      <path d="M8 0 L9.6 6.4 L16 8 L9.6 9.6 L8 16 L6.4 9.6 L0 8 L6.4 6.4Z" fill="#EBA52C" />
    </svg>
  );
}

/** Gift box icon (marigold box, leaf-red ribbon). */
export function GiftIcon({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
      <rect x="3" y="9" width="18" height="12" rx="2" fill="#EBA52C" />
      <rect x="2" y="7" width="20" height="4" rx="1.5" fill="#E2742B" />
      <rect x="10.5" y="7" width="3" height="14" fill="#D5372A" />
      <path d="M12 7 C9 2 5 4 7 7Z M12 7 C15 2 19 4 17 7Z" fill="#D5372A" />
    </svg>
  );
}
