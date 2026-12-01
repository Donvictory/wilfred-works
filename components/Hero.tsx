"use client";

import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export type HeroLine = {
  text: string;
  href: string;
  /** What the line leads to, said plainly for anyone skimming. */
  note: string;
};

type Props = {
  lines: HeroLine[];
  portrait: StaticImageData;
  name: string;
  role: string;
};

const ease = [0.2, 0.7, 0.1, 1] as const;

/**
 * The homepage opener: a three-line refrain, one trade per line, each line a
 * link, beside Wilfred's portrait. This is the page's single orchestrated
 * motion moment.
 */
export function Hero({ lines, portrait, name, role }: Props) {
  const reduce = useReducedMotion();

  return (
    <section className="gutter grid gap-10 pb-16 pt-10 md:grid-cols-12 md:items-end md:gap-8 md:pb-24 md:pt-16">
      <h1 className="font-display font-extrabold leading-[0.88] tracking-[-0.01em] text-[clamp(3.4rem,8.2vw,8.75rem)] md:col-span-8">
        {lines.map((line, i) => {
          const last = i === lines.length - 1;
          return (
            <Reveal key={line.href} index={i}>
              <Link
                href={line.href}
                className={`group flex items-end justify-between gap-6 pt-1 hover:text-ink-soft ${
                  i > 0 ? "border-t border-rule" : ""
                }`}
              >
                <span>
                  {last ? line.text.replace(/\.$/, "") : line.text}
                  {last && (
                    <motion.span
                      aria-hidden="true"
                      className="text-wax"
                      animate={reduce ? undefined : { opacity: [1, 0.55, 1, 0.8, 1] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 1.6 }}
                    >
                      .
                    </motion.span>
                  )}
                </span>
                <span className="mb-[0.55em] hidden shrink-0 font-body text-base font-normal leading-none tracking-normal text-mortar group-hover:text-ink group-hover:underline lg:block">
                  {line.note}
                </span>
              </Link>
            </Reveal>
          );
        })}
      </h1>

      <motion.figure
        className="md:col-span-4"
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 1.2, ease, delay: 0.35 }}
      >
        <div className="relative aspect-[4/5] max-h-[70vh] w-full overflow-hidden bg-rule">
          <Image
            src={portrait}
            alt={`Portrait of ${name}`}
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 768px) 33vw, 100vw"
            // The source photo is a wide street scene; zoom in on Wilfred.
            className="origin-[50%_78%] scale-[1.7] object-cover"
            style={{ objectPosition: "50% 70%" }}
          />
        </div>
        <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-base">
          <span className="font-display text-2xl font-bold">{name}</span>
          <span className="text-mortar">{role}</span>
        </figcaption>
      </motion.figure>
    </section>
  );
}

function Reveal({ index, children }: { index: number; children: React.ReactNode }) {
  return (
    <span className="block overflow-hidden pb-[0.04em]">
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.9, ease, delay: 0.15 + index * 0.14 }}
      >
        {children}
      </motion.span>
    </span>
  );
}
