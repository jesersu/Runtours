"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { support } from "@/lib/content";
import { stagger, riseIn, viewportOnce } from "@/lib/motion";

export default function Support() {
  return (
    <section className="border-t border-line py-24 md:py-32">
      <Container>
        <Reveal className="max-w-2xl">
          <p className="text-sm tracking-[0.14em] text-ink-muted uppercase">Soporte</p>
          <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance">
            Nunca te quedás solo con una duda
          </h2>
        </Reveal>

        <motion.ul
          variants={stagger(0.1, 0.09)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8"
        >
          {support.map((item) => (
            <motion.li key={item.title} variants={riseIn}>
              <a href="#support" className="group block border-t border-ink pt-6">
                <h3 className="text-xl font-medium tracking-[-0.02em]">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft text-pretty">
                  {item.body}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium">
                  Explorar
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
                  >
                    <path
                      d="M3 8h10M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>
            </motion.li>
          ))}
        </motion.ul>

        <Reveal delay={0.1}>
          <p className="mt-14 text-sm text-ink-muted">
            Atención 24/7, todos los días del año.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
