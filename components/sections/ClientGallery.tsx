"use client";

import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { clients } from "@/lib/content";

/**
 * Two marquee rows drifting in opposite directions. The list is duplicated so
 * the -50% translate loops seamlessly; `aria-hidden` on the copy keeps screen
 * readers from hearing every project twice.
 */
export default function ClientGallery() {
  const rowA = clients.slice(0, 6);
  const rowB = clients.slice(6);

  return (
    <section id="gallery" className="overflow-hidden py-24 md:py-32">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm tracking-[0.14em] text-ink-muted uppercase">Galería</p>
          <h2 className="mt-4 text-[clamp(2rem,5vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance">
            Hecho por gente como vos
          </h2>
        </Reveal>
      </Container>

      <div className="mt-16 flex flex-col gap-5">
        <MarqueeRow items={rowA} duration={48} />
        <MarqueeRow items={rowB} duration={62} reverse />
      </div>
    </section>
  );
}

function MarqueeRow({
  items,
  duration,
  reverse = false,
}: {
  items: typeof clients;
  duration: number;
  reverse?: boolean;
}) {
  const loop = [...items, ...items];

  return (
    <div className="group relative">
      <div
        className="flex w-max gap-5 group-hover:[animation-play-state:paused]"
        style={{
          animation: `${reverse ? "marquee-reverse" : "marquee"} ${duration}s linear infinite`,
        }}
      >
        {loop.map((client, i) => (
          <a
            key={`${client.name}-${i}`}
            href="#gallery"
            target="_blank"
            rel="noopener noreferrer"
            aria-hidden={i >= items.length}
            tabIndex={i >= items.length ? -1 : 0}
            className="relative aspect-4/5 w-[240px] shrink-0 overflow-hidden rounded-xl bg-paper-alt md:w-[300px]"
          >
            <Image
              src={client.src}
              alt={client.name}
              fill
              sizes="300px"
              className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
            />
          </a>
        ))}
      </div>
    </div>
  );
}
