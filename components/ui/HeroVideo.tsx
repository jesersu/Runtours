"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, type MotionValue } from "motion/react";

const MOBILE_QUERY = "(max-width: 767px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

type Variant = "desktop" | "mobile";

/**
 * Picks a cut per viewport instead of letting `object-cover` crop a landscape
 * file down to a phone-width sliver. Nothing is fetched during render: the
 * poster carries the first paint and the matching source is attached on mount,
 * so reduced-motion users never download a video at all.
 */
export default function HeroVideo({ scale }: { scale: MotionValue<number> }) {
  // `null` covers both "not mounted yet" and "reduced motion" — in either case
  // no video is attached and the poster stands alone.
  const [variant, setVariant] = useState<Variant | null>(null);

  useEffect(() => {
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;

    const mq = window.matchMedia(MOBILE_QUERY);
    const sync = () => setVariant(mq.matches ? "mobile" : "desktop");

    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const isMobile = variant === "mobile";
  const poster = isMobile
    ? "/media/video/hero-poster-mobile.jpg"
    : "/media/video/hero-poster.jpg";

  return (
    <motion.div style={{ scale }} className="absolute inset-0">
      {/* Always painted, so the fold is never empty while the video arrives. */}
      <Image
        src={poster}
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {variant && (
        <video
          key={variant}
          autoPlay
          muted
          loop
          playsInline
          disablePictureInPicture
          preload="none"
          poster={poster}
          className="absolute inset-0 h-full w-full object-cover"
        >
          {!isMobile && <source src="/media/video/hero.webm" type="video/webm" />}
          <source
            src={isMobile ? "/media/video/hero-mobile.mp4" : "/media/video/hero.mp4"}
            type="video/mp4"
          />
        </video>
      )}
    </motion.div>
  );
}
