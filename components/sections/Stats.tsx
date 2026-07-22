"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { stats } from "@/lib/content";
import { EASE_OUT_EXPO, stagger, riseIn, viewportOnce } from "@/lib/motion";

export default function Stats() {
  return (
    <section className="border-y border-line bg-paper-alt py-20 md:py-28">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm tracking-[0.14em] text-ink-muted uppercase">
            Confianza
          </p>
          <h2 className="mt-4 text-[clamp(1.75rem,4vw,3rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">
            Gente construyendo cosas reales, todos los días
          </h2>
        </Reveal>

        <motion.dl
          variants={stagger(0.15, 0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8"
        >
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={riseIn} className="text-center">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <Counter value={stat.value} suffix={stat.suffix} />
                <p className="mt-3 text-sm text-ink-soft">{stat.label}</p>
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}

/**
 * Counts up once the number is actually on screen. Driven by a motion value so
 * the tween runs off the main React render path.
 */
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toString());

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, value, { duration: 2, ease: EASE_OUT_EXPO });
    return controls.stop;
  }, [inView, count, value]);

  return (
    <span
      ref={ref}
      className="block text-[clamp(3rem,8vw,5.5rem)] leading-none font-semibold tracking-[-0.05em] tabular-nums"
    >
      <motion.span>{rounded}</motion.span>
      <span className="text-ink-muted">{suffix}</span>
    </span>
  );
}
