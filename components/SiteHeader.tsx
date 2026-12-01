"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Wordmark } from "@/components/Wordmark";
import { nav, whatsappLink } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  // The menu remembers which page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (fn: (v: boolean) => boolean) => setOpenOn(fn(open) ? pathname : null);

  return (
    <header className="gutter relative z-30 border-b border-rule">
      <div className="flex h-16 items-center justify-between gap-6">
        <Wordmark />

        <nav aria-label="Main" className="hidden md:block">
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

        <button
          type="button"
          className="-mr-2 px-2 py-2 text-base md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            className="absolute inset-x-0 top-full overflow-hidden border-b border-rule bg-lime md:hidden"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.35, ease: [0.3, 0.7, 0.2, 1] }}
          >
            <ul className="gutter flex flex-col pb-6 pt-2">
              {nav.map((item) => (
                <li key={item.href} className="border-b border-rule">
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="block py-3 font-display text-4xl font-bold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-5">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-ink px-4 py-3 text-lime"
                >
                  Message on WhatsApp
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
