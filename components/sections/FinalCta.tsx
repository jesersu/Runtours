"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { EASE_OUT_EXPO } from "@/lib/motion";

export default function FinalCta() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  // Headline scales up slightly as the section centers — a soft arrival beat.
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);

  return (
    <section id="start" ref={ref} className="bg-ink py-28 text-paper md:py-40">
      <Container>
        <motion.div style={{ scale, opacity }} className="mx-auto max-w-3xl text-center">
          <h2 className="text-[clamp(2.25rem,6.5vw,4.75rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance">
            Empezá hoy tu prueba gratis
          </h2>
          <p className="mx-auto mt-6 max-w-md text-paper/60 text-pretty">
            Catorce días completos para armarlo, romperlo y volverlo a armar. Sin
            tarjeta de crédito.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay: 0.2 }}
            className="mt-10"
          >
            <Button
              href="#start"
              size="lg"
              className="bg-paper text-ink hover:bg-paper/85"
            >
              Comenzar gratis
            </Button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
