"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Wordmark } from "@/components/Wordmark";
import { nav, site, whatsappLink } from "@/lib/site";

const ease = [0.65, 0, 0.2, 1] as const;

const menu = [{ href: "/", label: "Home" }, ...nav];

export function SiteHeader() {
  const pathname = usePathname();
  // The menu remembers which page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const button = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpenOn(null), []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        button.current?.focus();
      }
    };
    // The overlay only exists below the desktop breakpoint.
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && close();

    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open, close]);

  return (
    <>
      <header
        className={`gutter sticky top-0 z-50 border-b ${
          open ? "on-ink border-lime/15 bg-ink text-lime" : "border-rule bg-lime text-ink"
        }`}
      >
        <div className="flex h-16 items-center justify-between gap-6">
          <Wordmark className={open ? "text-wax" : ""} />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8 text-base">
              {nav.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={
                        active
                          ? "underline decoration-wax decoration-2 underline-offset-[0.35em]"
                          : "hover:underline hover:underline-offset-[0.35em]"
                      }
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-ink px-4 py-2 text-lime hover:bg-ink-soft"
                >
                  Message on WhatsApp
                </a>
              </li>
            </ul>
          </nav>

          <Hamburger
            ref={button}
            open={open}
            onToggle={() => setOpenOn(open ? null : pathname)}
          />
        </div>
      </header>

      <AnimatePresence>
        {open && <MenuOverlay pathname={pathname} />}
      </AnimatePresence>
    </>
  );
}

/**
 * Three uneven bars, like planks of different lengths. On open the outer two
 * swing into a cross and the middle one slides away.
 */
function Hamburger({
  open,
  onToggle,
  ref,
}: {
  open: boolean;
  onToggle: () => void;
  ref: React.Ref<HTMLButtonElement>;
}) {
  const t = { duration: 0.45, ease };
  return (
    <button
      ref={ref}
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls="site-menu"
      aria-label={open ? "Close menu" : "Open menu"}
      className="relative -mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
    >
      <span aria-hidden="true" className="relative block h-4 w-7">
        <motion.span
          className="absolute right-0 top-0 block h-[2.5px] bg-current"
          initial={false}
          animate={open ? { top: 7, rotate: 45, width: 28 } : { top: 0, rotate: 0, width: 28 }}
          transition={t}
        />
        <motion.span
          className="absolute right-0 top-[7px] block h-[2.5px] bg-current"
          initial={false}
          animate={open ? { width: 0, opacity: 0 } : { width: 18, opacity: 1 }}
          transition={t}
        />
        <motion.span
          className="absolute right-0 block h-[2.5px] bg-wax"
          initial={false}
          animate={
            open
              ? { top: 7, rotate: -45, width: 28 }
              : { top: 14, rotate: 0, width: 22 }
          }
          transition={t}
        />
      </span>
    </button>
  );
}

/** Full-screen menu that drops down like a blind, with the entries following it in. */
function MenuOverlay({ pathname }: { pathname: string }) {
  const first = useRef<HTMLAnchorElement>(null);
  useEffect(() => first.current?.focus({ preventScroll: true }), []);

  return (
    <motion.div
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="on-ink fixed inset-x-0 bottom-0 top-16 z-[45] flex flex-col overflow-y-auto bg-ink text-lime lg:hidden"
      initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
      exit={{ clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.45, ease, delay: 0.1 } }}
      transition={{ duration: 0.6, ease }}
    >
      <nav aria-label="Main" className="gutter flex-1 pt-6">
        <ul>
          {menu.map((item, i) => {
            const active = pathname === item.href;
            return (
              <motion.li
                key={item.href}
                className="overflow-hidden border-b border-lime/15"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.55, ease, delay: 0.18 + i * 0.07 }}
              >
                <Link
                  ref={i === 0 ? first : undefined}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`block py-4 font-display text-[clamp(2.75rem,13vw,4.5rem)] font-extrabold leading-[0.9] ${
                    active ? "text-wax" : ""
                  }`}
                >
                  {item.label}
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </nav>

      <motion.div
        className="gutter mt-10 border-t border-lime/15 pb-8 pt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.1 } }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-wax px-5 py-3 font-medium text-ink"
        >
          Message on WhatsApp
        </a>
        <p className="mt-4 text-base text-lime/60">
          {site.whatsappDisplay}, {site.location}
        </p>
      </motion.div>
    </motion.div>
  );
}
