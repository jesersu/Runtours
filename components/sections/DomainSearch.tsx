"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

export default function DomainSearch() {
  const [value, setValue] = useState("");

  return (
    <section className="border-y border-line bg-paper-alt py-24 md:py-28">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-[clamp(1.75rem,4.5vw,3rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">
            Empezá por el nombre
          </h2>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="group mt-10 flex items-center gap-3 border-b border-ink/25 pb-3 transition-colors duration-300 focus-within:border-ink"
          >
            <label htmlFor="domain" className="sr-only">
              Buscar un dominio
            </label>
            <input
              id="domain"
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="minegocio.com"
              autoComplete="off"
              className="w-full bg-transparent text-2xl tracking-[-0.03em] outline-none placeholder:text-ink-muted md:text-3xl"
            />
            <button
              type="submit"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-300 hover:scale-105 active:scale-95"
              aria-label="Buscar dominio"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </form>

          <p className="mt-5 text-sm text-ink-soft">
            ¿Ya tenés un dominio?{" "}
            <a href="#transfer" className="underline underline-offset-4 hover:text-ink">
              Transferilo ahora
            </a>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
