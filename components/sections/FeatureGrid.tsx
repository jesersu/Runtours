"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { features } from "@/lib/content";
import { stagger, riseIn } from "@/lib/motion";

export default function FeatureGrid() {
  return (
    <section id="features" className="py-24 md:py-32">
      <Container>
        <Reveal className="max-w-2xl">
          <p className="text-sm tracking-[0.14em] text-ink-muted uppercase">
            Capacidades
          </p>
          <h2 className="mt-4 text-[clamp(2rem,5vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance">
            Todo lo que tu negocio necesita, en un mismo lugar
          </h2>
        </Reveal>

        <motion.ul
          variants={stagger(0.1, 0.07)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((feature) => (
            <motion.li key={feature.title} variants={riseIn}>
              <a href="#features" className="group block">
                <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-paper-alt">
                  <Image
                    src={feature.src}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </div>

                <h3 className="mt-5 text-xl font-medium tracking-[-0.02em]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {feature.body}
                </p>
                <p className="mt-4 text-xs text-ink-muted">
                  Ideal para: {feature.audience}
                </p>

                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium">
                  Ver más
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
      </Container>
    </section>
  );
}
