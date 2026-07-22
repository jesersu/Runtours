import Image from "next/image";
import { cn } from "@/lib/cn";

type Theme = "dark" | "light" | "cream";

const themes: Record<Theme, { shell: string; bar: string; pill: string; title: string }> =
  {
    dark: {
      shell: "bg-[#2a1410]",
      bar: "text-[#f3d9a4]",
      pill: "bg-[#f3d9a4] text-[#2a1410]",
      title: "text-[#f3d9a4]",
    },
    light: {
      shell: "bg-[#f7f5f1]",
      bar: "text-[#3a2c23]",
      pill: "bg-[#3a2c23] text-[#f7f5f1]",
      title: "text-[#f7f5f1]",
    },
    cream: {
      shell: "bg-[#e6e2da]",
      bar: "text-[#4a4237]",
      pill: "bg-[#4a4237] text-[#e6e2da]",
      title: "text-[#f2ece1]",
    },
  };

/**
 * A miniature website used as decorative content in the hero carousel. It fills
 * whatever slot it is placed in, so sizing stays with the carousel. Marked
 * `aria-hidden` because the nav labels and buttons inside are scenery.
 */
export default function SiteCard({
  brand,
  nav,
  cta,
  title,
  theme,
  src,
}: {
  brand: string;
  nav: string[];
  cta: string;
  title: string;
  theme: Theme;
  src: string;
}) {
  const t = themes[theme];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex h-full w-full flex-col overflow-hidden rounded-xl shadow-[0_40px_90px_-25px_rgba(0,0,0,0.75)] md:rounded-2xl",
        t.shell,
      )}
    >
      <div className="flex shrink-0 items-center justify-between gap-4 px-4 py-2.5 md:px-7 md:py-4">
        <span
          className={cn(
            "font-serif text-sm tracking-tight whitespace-nowrap md:text-xl",
            t.bar,
          )}
        >
          {brand}
        </span>

        <nav
          className={cn("hidden items-center gap-5 text-[11px] md:flex", t.bar)}
        >
          {nav.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </nav>

        <span
          className={cn(
            "rounded-full px-3 py-1 text-[9px] whitespace-nowrap md:px-4 md:py-1.5 md:text-[11px]",
            t.pill,
          )}
        >
          {cta}
        </span>
      </div>

      <div className="relative min-h-0 flex-1 overflow-hidden">
        <Image
          src={src}
          alt=""
          fill
          sizes="(max-width: 768px) 60vw, 50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
        <span
          className={cn(
            "absolute bottom-4 left-4 max-w-[68%] font-serif text-2xl leading-[0.92] tracking-tight text-balance md:bottom-8 md:left-8 md:text-5xl",
            t.title,
          )}
        >
          {title}
        </span>
      </div>
    </div>
  );
}
