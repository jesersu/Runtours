"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { faqs } from "@/lib/content";
import { EASE_OUT_EXPO } from "@/lib/motion";

export default function Faq() {
  // Single-open accordion: `null` means everything is collapsed.
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 md:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="text-sm tracking-[0.14em] text-ink-muted uppercase">
              Preguntas
            </p>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance">
              Lo que casi siempre nos preguntan
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <ul className="divide-y divide-line border-y border-line">
              {faqs.map((faq, i) => {
                const isOpen = open === i;
                return (
                  <li key={faq.q}>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-6 py-6 text-left"
                    >
                      <span className="text-lg tracking-[-0.02em] md:text-xl">
                        {faq.q}
                      </span>
                      <span className="relative mt-2 h-3 w-3 shrink-0">
                        <span className="absolute top-1/2 left-0 h-px w-3 bg-ink" />
                        <span
                          className={`absolute top-0 left-1/2 h-3 w-px bg-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isOpen ? "scale-y-0" : "scale-y-100"
                          }`}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-xl pb-7 leading-relaxed text-ink-soft text-pretty">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
