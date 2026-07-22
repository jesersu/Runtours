"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { templates } from "@/lib/content";
import { EASE_OUT_EXPO } from "@/lib/motion";

export default function TemplateShowcase() {
  const [index, setIndex] = useState(0);
  const active = templates[index];

  return (
    <section id="templates" className="py-24 md:py-32">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm tracking-[0.14em] text-ink-muted uppercase">
            Plantillas
          </p>
          <h2 className="mt-4 text-[clamp(2rem,5vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance">
            Empezá desde una base bien resuelta
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-ink-soft text-pretty">
            Cada plantilla llega con tipografía, ritmo y jerarquía ya definidos.
            Cambiás lo que quieras sin romper nada.
          </p>
        </Reveal>

        <div className="mt-16 grid items-center gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          {/* Selector — doubles as the section's secondary navigation. */}
          <Reveal className="order-2 lg:order-1">
            <ul className="divide-y divide-line border-y border-line">
              {templates.map((template, i) => (
                <li key={template.name}>
                  <button
                    type="button"
                    onMouseEnter={() => setIndex(i)}
                    onFocus={() => setIndex(i)}
                    onClick={() => setIndex(i)}
                    aria-current={i === index}
                    className="group flex w-full items-baseline justify-between gap-4 py-5 text-left"
                  >
                    <span
                      className={`text-2xl tracking-[-0.03em] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:text-3xl ${
                        i === index
                          ? "translate-x-2 font-medium text-ink"
                          : "text-ink-muted group-hover:translate-x-2 group-hover:text-ink"
                      }`}
                    >
                      {template.name}
                    </span>
                    <span className="shrink-0 text-xs tracking-[0.1em] text-ink-muted uppercase">
                      {template.category}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <Button href="#templates" variant="outline" className="mt-8">
              Ver todas las plantillas
            </Button>
          </Reveal>

          <Reveal delay={0.08} className="order-1 lg:order-2">
            <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-paper-alt md:rounded-3xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.src}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
                  className="absolute inset-0"
                >
                  <Image
                    src={active.src}
                    alt={`Plantilla ${active.name}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-ink/10 ring-inset md:rounded-3xl" />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
