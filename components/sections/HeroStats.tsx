"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import Odometer from "@/components/ui/Odometer";
import { stats, statsIntro } from "@/lib/content";
import { riseIn, stagger, viewportOnce } from "@/lib/motion";

/**
 * Solid black block that closes the hero. It doubles as the clipping edge for
 * the card carousel above, which is what makes those cards look cut off rather
 * than simply ending.
 */
export default function HeroStats() {
  return (
    <div className="relative z-10 bg-ink pt-20 pb-28 text-paper md:pt-24 md:pb-36">
      <Container>
        <motion.p
          variants={riseIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto max-w-2xl text-center text-base text-paper/85 text-pretty md:text-lg"
        >
          {statsIntro}
        </motion.p>

        <motion.dl
          variants={stagger(0.2, 0.14)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-16 grid gap-14 md:mt-24 md:grid-cols-3 md:gap-8"
        >
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={riseIn} className="text-center">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block text-[clamp(2.75rem,6vw,4.25rem)] leading-none font-medium tracking-[-0.04em]">
                  <Odometer
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </span>
                <p className="mt-5 text-sm text-paper/75">{stat.label}</p>
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </Container>
    </div>
  );
}
