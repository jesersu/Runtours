"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { tools } from "@/lib/content";
import { stagger, riseIn, viewportOnce } from "@/lib/motion";

export default function ToolsCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const syncEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    syncEdges();
    window.addEventListener("resize", syncEdges);
    return () => window.removeEventListener("resize", syncEdges);
  }, [syncEdges]);

  // Scroll by one viewport-width of cards so paging always lands on a card edge.
  const page = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section id="tools" className="bg-ink py-24 text-paper md:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal className="max-w-xl">
            <p className="text-sm tracking-[0.14em] text-paper/50 uppercase">
              Plataforma
            </p>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance">
              Herramientas que se hablan entre sí
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="flex gap-3">
            <ArrowButton
              direction="prev"
              disabled={atStart}
              onClick={() => page(-1)}
            />
            <ArrowButton direction="next" disabled={atEnd} onClick={() => page(1)} />
          </Reveal>
        </div>
      </Container>

      <motion.ul
        ref={trackRef}
        onScroll={syncEdges}
        variants={stagger(0.1, 0.06)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-2 md:px-10"
      >
        {tools.map((tool) => (
          <motion.li
            key={tool.title}
            variants={riseIn}
            className="w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-[26vw] xl:w-[320px]"
          >
            <article className="group flex h-full min-h-[280px] flex-col justify-between rounded-2xl border border-paper/15 p-7 transition-colors duration-500 hover:border-paper/40 hover:bg-paper/5">
              <span className="text-sm text-paper/40">{tool.title}</span>
              <p className="mt-10 text-2xl leading-tight tracking-[-0.025em] text-balance">
                {tool.body}
              </p>
            </article>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}

function ArrowButton({
  direction,
  disabled,
  onClick,
}: {
  direction: "prev" | "next";
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "prev" ? "Anterior" : "Siguiente"}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/25 text-paper transition-all duration-300 hover:border-paper hover:bg-paper hover:text-ink disabled:pointer-events-none disabled:opacity-30"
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
