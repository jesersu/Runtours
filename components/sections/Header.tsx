"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Container from "@/components/ui/Container";
import { nav } from "@/lib/content";
import { EASE_OUT_EXPO } from "@/lib/motion";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  // Over the video hero the bar is transparent with light text; once the page
  // scrolls it flips to the solid light treatment used by every other section.
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 80));

  const solid = scrolled || open;

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay: 0.1 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "border-b border-line bg-paper/90 text-ink backdrop-blur-xl"
          : "border-b border-transparent text-paper"
      }`}
    >
      <Container className="flex h-[76px] items-center justify-between">
        <Link
          href="/"
          className="text-lg font-semibold tracking-[0.12em] uppercase"
        >
          Estudio
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`group relative text-sm transition-colors ${
                solid ? "text-ink-soft hover:text-ink" : "text-paper/85 hover:text-paper"
              }`}
            >
              {item.label}
              <span
                className={`absolute -bottom-1 left-0 h-px w-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full ${
                  solid ? "bg-ink" : "bg-paper"
                }`}
              />
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <Link
            href="#login"
            className={`text-xs font-medium tracking-[0.1em] uppercase transition-colors ${
              solid ? "text-ink-soft hover:text-ink" : "text-paper/85 hover:text-paper"
            }`}
          >
            Iniciar sesión
          </Link>
          <Link
            href="#start"
            className={`inline-flex h-11 items-center rounded-sm px-7 text-xs font-semibold tracking-[0.1em] uppercase transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.04] active:scale-[0.98] ${
              solid ? "bg-ink text-paper" : "bg-paper text-ink"
            }`}
          >
            Empezar
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] lg:hidden"
        >
          <span
            className={`h-px w-6 transition-transform duration-300 ${
              solid ? "bg-ink" : "bg-paper"
            } ${open ? "translate-y-[3px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-6 transition-transform duration-300 ${
              solid ? "bg-ink" : "bg-paper"
            } ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
          />
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="overflow-hidden lg:hidden"
          >
            <Container className="flex flex-col gap-1 pb-6">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-line py-4 text-2xl tracking-tight"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="#start"
                onClick={() => setOpen(false)}
                className="mt-6 inline-flex h-14 w-full items-center justify-center rounded-sm bg-ink text-sm font-semibold tracking-[0.1em] text-paper uppercase"
              >
                Empezar
              </Link>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
