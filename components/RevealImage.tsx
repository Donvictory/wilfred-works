"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

type Props = {
  src: string | StaticImageData;
  alt: string;
  /** Tailwind aspect class for the frame, e.g. "aspect-[16/10]". */
  aspect: string;
  sizes: string;
  preload?: boolean;
  /** CSS object-position, for steering the crop toward the subject. */
  position?: string;
  className?: string;
};

/**
 * A photo that uncovers itself from the bottom up the first time it scrolls
 * into view, like a sheet being pulled off. Plays once, never on hover.
 *
 * The outer frame is what gets observed; only the inner layer is clipped.
 * Observing a fully clipped element never reports it as visible.
 */
export function RevealImage({ src, alt, aspect, sizes, preload, position, className = "" }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const inView = useInView(frame, { once: true, amount: 0.2 });

  return (
    <div ref={frame} className={`relative overflow-hidden ${aspect} ${className}`}>
      <motion.div
        className="absolute inset-0 bg-rule"
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={inView ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
        transition={{ duration: 1.1, ease: [0.3, 0.7, 0.2, 1] }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          placeholder={typeof src === "string" ? "empty" : "blur"}
          className="object-cover"
          style={position ? { objectPosition: position } : undefined}
        />
      </motion.div>
    </div>
  );
}
