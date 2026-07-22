"use client";

import { useCallback, useEffect, useState } from "react";
import SiteCard from "@/components/ui/SiteCard";
import { siteCards } from "@/lib/content";

/**
 * Five visible slots arranged around a centre card. Side cards are scaled down,
 * pushed down and rotated outward with a flat 2D rotation — no perspective — and
 * darkened, so the centre card is the only one that reads as "in focus".
 */
const SLOTS = [
  { x: "-200%", y: "10%", scale: 0.8, rotate: -4, dim: true },
  { x: "calc(-100% - 20px)", y: "5%", scale: 0.88, rotate: -2, dim: true },
  { x: "0%", y: "25px", scale: 1, rotate: 0, dim: false },
  { x: "calc(100% + 20px)", y: "5%", scale: 0.88, rotate: 2, dim: true },
  { x: "200%", y: "10%", scale: 0.8, rotate: 4, dim: true },
];

/** How long a card sits still before the row steps forward. */
const DWELL_MS = 4000;

export default function AngledCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = siteCards.length;

  const step = useCallback(
    (dir: number) => setActive((i) => (i + dir + total) % total),
    [total],
  );

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => step(1), DWELL_MS);
    return () => clearInterval(id);
  }, [paused, step]);

  return (
    <div
      // Horizontal clipping hides cards leaving the row; the bottom padding keeps
      // the rotated corners of the side cards from being clipped with them.
      className="relative w-full overflow-hidden pt-6 pb-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Stage width defines 100% for the slot translateX values above. */}
      <div className="relative mx-auto aspect-16/10 w-[60vw] md:w-[50vw]">
        {siteCards.map((card, i) => {
          // Offset of this card from the active one, wrapped to be centred on 0.
          let rel = (((i - active) % total) + total) % total;
          if (rel > total / 2) rel -= total;

          const slot = SLOTS[rel + 2];
          const visible = Boolean(slot);

          return (
            <div
              key={card.brand}
              className="absolute inset-0 transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                opacity: visible ? 1 : 0,
                zIndex: visible ? 10 - Math.abs(rel) : 0,
                transform: visible
                  ? `translateX(${slot.x}) translateY(${slot.y}) scale(${slot.scale}) rotate(${slot.rotate}deg)`
                  : "scale(0.7)",
              }}
            >
              <SiteCard {...card} />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-xl bg-ink transition-opacity duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] md:rounded-2xl"
                style={{ opacity: slot?.dim ? 0.45 : 0 }}
              />
            </div>
          );
        })}
      </div>

      {/* Wide click areas on either side, matching the reference's edge controls. */}
      <button
        type="button"
        onClick={() => step(-1)}
        aria-label="Sitio anterior"
        className="absolute inset-y-0 left-0 z-20 w-[20vw] cursor-w-resize"
      />
      <button
        type="button"
        onClick={() => step(1)}
        aria-label="Sitio siguiente"
        className="absolute inset-y-0 right-0 z-20 w-[20vw] cursor-e-resize"
      />
    </div>
  );
}
