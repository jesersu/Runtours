"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Container from "@/components/ui/Container";
import AngledCarousel from "@/components/ui/AngledCarousel";
import HeroVideo from "@/components/ui/HeroVideo";
import HeroStats from "@/components/sections/HeroStats";
import { EASE_OUT_EXPO } from "@/lib/motion";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Copy drifts down and fades while the video slowly pushes in behind it.
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <section className="relative bg-ink text-paper">
      {/* Video stage. Clipped, so the carousel sitting at its bottom edge gets
          cut off by the black stats block instead of fading out. */}
      <div ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden">
        <HeroVideo scale={videoScale} />

        <div className="absolute inset-0 bg-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-transparent to-ink/65" />

        <motion.div
          style={{ y: copyY, opacity: copyOpacity }}
          className="relative z-10 flex flex-1 items-center pt-28 pb-8"
        >
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <motion.h1
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: EASE_OUT_EXPO, delay: 0.2 }}
                className="text-[clamp(2.5rem,6.5vw,5rem)] leading-[1.02] font-normal tracking-[-0.03em] text-balance"
              >
                Todo lo que imaginás, con dirección propia
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay: 0.38 }}
                className="mt-10"
              >
                <a
                  href="#start"
                  className="inline-flex h-14 items-center justify-center rounded-sm bg-paper px-10 text-sm font-semibold tracking-[0.08em] text-ink uppercase transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03] active:scale-[0.98]"
                >
                  Comenzar
                </a>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay: 0.55 }}
                className="mt-8 text-sm text-paper/80"
              >
                Empezá gratis. No hace falta tarjeta de crédito.
              </motion.p>
            </div>
          </Container>
        </motion.div>

        {/* Cards finish whole, above the black band — a flat cut across their
            bottoms would hide the outward rotation of the side cards. */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, ease: EASE_OUT_EXPO, delay: 0.5 }}
          className="relative z-10 pb-10 md:pb-14"
        >
          <AngledCarousel />
        </motion.div>
      </div>

      <HeroStats />
    </section>
  );
}
