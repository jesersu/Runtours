"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { templates } from "@/lib/content";
import { EASE_OUT_EXPO } from "@/lib/motion";

const ROTATE_MS = 4200;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // The frame drifts up and fades slightly slower than the copy above it.
  const mediaY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const go = useCallback((dir: number) => {
    setDirection(dir);
    setIndex((i) => (i + dir + templates.length) % templates.length);
  }, []);

  useEffect(() => {
    const id = setInterval(() => go(1), ROTATE_MS);
    return () => clearInterval(id);
  }, [go, index]);

  const active = templates[index];

  return (
    <section ref={sectionRef} className="relative overflow-hidden pt-[140px] pb-24">
      <Container>
        <motion.div
          style={{ y: copyY, opacity: copyOpacity }}
          className="mx-auto max-w-4xl text-center"
        >
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE_OUT_EXPO, delay: 0.15 }}
            className="text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-balance"
          >
            Tu proyecto merece un lugar propio
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay: 0.3 }}
            className="mx-auto mt-6 max-w-xl text-lg text-ink-soft text-pretty"
          >
            Diseñá, publicá y hacé crecer tu proyecto desde un solo lugar. Sin
            plantillas rígidas y sin depender de nadie para cambiar una coma.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay: 0.42 }}
            className="mt-9 flex flex-col items-center gap-3"
          >
            <Button href="#start" size="lg">
              Comenzar gratis
            </Button>
            <span className="text-sm text-ink-muted">
              Prueba de 14 días. No pedimos tarjeta.
            </span>
          </motion.div>
        </motion.div>
      </Container>

      <motion.div style={{ y: mediaY }} className="mt-16 md:mt-20">
        <Container>
          <div className="relative mx-auto max-w-5xl">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-paper-alt md:aspect-[16/10] md:rounded-3xl">
              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.div
                  key={active.src}
                  custom={direction}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 1, ease: EASE_OUT_EXPO }}
                  className="absolute inset-0"
                >
                  <Image
                    src={active.src}
                    alt={`Vista previa de la plantilla ${active.name}`}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 1024px"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-ink/10 ring-inset md:rounded-3xl" />
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <NavArrow direction="prev" onClick={() => go(-1)} />
                <NavArrow direction="next" onClick={() => go(1)} />
              </div>

              <div className="flex items-center gap-2">
                {templates.map((t, i) => (
                  <button
                    key={t.src}
                    type="button"
                    aria-label={`Ver plantilla ${t.name}`}
                    aria-current={i === index}
                    onClick={() => {
                      setDirection(i > index ? 1 : -1);
                      setIndex(i);
                    }}
                    className={`h-1.5 rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      i === index ? "w-8 bg-ink" : "w-1.5 bg-ink/25 hover:bg-ink/50"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </Container>
      </motion.div>
    </section>
  );
}

function NavArrow({
  direction,
  onClick,
}: {
  direction: "prev" | "next";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Anterior" : "Siguiente"}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className={direction === "prev" ? "rotate-180" : ""}
      >
        <path
          d="M6 3l5 5-5 5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
