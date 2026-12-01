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
 * link, beside Wilfred's round portrait. This is the page's single
 * orchestrated motion moment.
 */
export function Hero({ lines, portrait, name, role }: Props) {
  const reduce = useReducedMotion();

  return (
    <section className="gutter grid gap-8 pb-14 pt-8 md:grid-cols-12 md:items-center md:gap-8 md:pb-24 md:pt-16">
      {/* On phones the portrait reads as a byline above the headline. */}
      <figure className="flex items-center gap-4 md:order-2 md:col-span-4 md:flex-col md:items-start md:gap-0">
        <motion.div
          className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-full bg-rule sm:w-24 md:w-full md:max-w-[22rem]"
          initial={{ clipPath: "circle(0% at 50% 50%)" }}
          animate={{ clipPath: "circle(50% at 50% 50%)" }}
          transition={{ duration: 1.2, ease, delay: 0.3 }}
        >
          <Image
            src={portrait}
            alt={`Portrait of ${name}`}
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 768px) 30vw, 96px"
            // The source photo is a wide street scene; zoom in on Wilfred.
            className="origin-[50%_62%] scale-[1.9] object-cover"
            style={{ objectPosition: "50% 70%" }}
          />
        </motion.div>
        <figcaption className="md:mt-5">
          <span className="block font-display text-2xl font-bold leading-none md:text-3xl">
            {name}
          </span>
          <span className="mt-1 block text-base text-mortar">{role}</span>
        </figcaption>
      </figure>

      <h1 className="font-display text-[12.2vw] font-extrabold leading-[0.95] tracking-[-0.01em] md:order-1 md:col-span-8 md:text-[clamp(3.4rem,8.2vw,8.75rem)] md:leading-[0.9]">
        {lines.map((line, i) => {
          const last = i === lines.length - 1;
          return (
            <Reveal key={line.href} index={i}>
              <Link
                href={line.href}
                className={`group flex items-end justify-between gap-6 hover:text-ink-soft ${
                  i > 0 ? "border-t border-rule pt-[0.12em]" : ""
                }`}
              >
                <span className="whitespace-nowrap">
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
    </section>
  );
}

function Reveal({ index, children }: { index: number; children: React.ReactNode }) {
  return (
    <span className="block overflow-hidden pb-[0.1em]">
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
