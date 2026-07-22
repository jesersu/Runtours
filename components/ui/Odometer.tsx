"use client";

import { useRef } from "react";
import { useInView } from "motion/react";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * Slot-machine counter. Every digit is a 0–9 strip inside a one-line window;
 * landing on a value is just a translateY, so the whole thing animates on the
 * compositor with no per-frame JavaScript.
 */
export default function Odometer({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  // `once` latches this to true, so it doubles as "has already rolled".
  const rolled = useInView(ref, { once: true, amount: 0.6 });

  const digits = String(value).split("");

  return (
    <span ref={ref} className="inline-flex items-end tabular-nums">
      {prefix}
      {digits.map((digit, i) => (
        <span
          key={i}
          className="inline-block h-[1em] overflow-hidden leading-none"
          // Each strip starts a beat after the one to its left.
          style={{ transitionDelay: `${i * 90}ms` }}
        >
          <span
            className="flex flex-col transition-transform duration-[1800ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              transform: `translateY(-${(rolled ? Number(digit) : 0) * 10}%)`,
              transitionDelay: `${i * 90}ms`,
            }}
          >
            {DIGITS.map((n) => (
              <span key={n} className="h-[1em] leading-none">
                {n}
              </span>
            ))}
          </span>
        </span>
      ))}
      {suffix}
    </span>
  );
}
