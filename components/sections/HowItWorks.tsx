"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { steps } from "@/lib/content";
import { stagger, riseIn } from "@/lib/motion";

export default function HowItWorks() {
  return (
    <section className="border-y border-line bg-paper-alt py-24 md:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Sticky heading holds context while the numbered list scrolls past. */}
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-sm tracking-[0.14em] text-ink-muted uppercase">
              Cómo funciona
            </p>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance">
              De la idea al sitio publicado en seis pasos
            </h2>
          </Reveal>

          <motion.ol
            variants={stagger(0.05, 0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="divide-y divide-line border-t border-line"
          >
            {steps.map((step, i) => (
              <motion.li
                key={step.title}
                variants={riseIn}
                className="flex gap-6 py-8 md:gap-10"
              >
                <span className="shrink-0 text-sm text-ink-muted tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl font-medium tracking-[-0.02em] md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-ink-soft text-pretty">
                    {step.body}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </Container>
    </section>
  );
}
