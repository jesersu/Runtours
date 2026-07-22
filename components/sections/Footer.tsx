import Link from "next/link";
import Container from "@/components/ui/Container";
import { footerColumns } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-line py-16 md:py-20">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.2fr_repeat(4,1fr)]">
          <div>
            <Link href="/" className="text-lg font-semibold tracking-[-0.03em]">
              Estudio
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
              La plataforma para construir, vender y crecer con un sitio propio.
            </p>
          </div>

          {footerColumns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="text-sm font-medium">{column.title}</h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-ink-soft transition-colors hover:text-ink"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-8 text-sm text-ink-muted md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Estudio. Proyecto de demostración.</p>
          <ul className="flex flex-wrap gap-6">
            {["Términos", "Privacidad", "Seguridad", "Cookies"].map((item) => (
              <li key={item}>
                <a href="#" className="transition-colors hover:text-ink">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
