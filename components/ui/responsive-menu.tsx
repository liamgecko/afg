"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useMemo, useState } from "react";
import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button-link";

export type MenuItem = { href: string; label: string };

export function ResponsiveMenu({
  items,
  className,
}: {
  items: MenuItem[];
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const dialogId = useId();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // lock body scroll
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const variants = useMemo(() => {
    if (prefersReducedMotion) {
      return {
        backdrop: { hidden: { opacity: 0 }, show: { opacity: 1 } },
        panel: { hidden: { x: 0 }, show: { x: 0 } },
      };
    }
    return {
      backdrop: { hidden: { opacity: 0 }, show: { opacity: 1 } },
      panel: { hidden: { x: "100%" }, show: { x: 0 } },
    };
  }, [prefersReducedMotion]);

  return (
    <div className={cn(className)}>
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-haspopup="dialog"
        aria-controls={dialogId}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="no-underline relative z-50 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/70 text-brand-dark backdrop-blur transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime focus-visible:ring-offset-2 focus-visible:ring-offset-brand-light dark:bg-brand-dark-accent dark:text-brand-light dark:hover:bg-brand-dark-accent/90 dark:focus-visible:ring-offset-brand-dark md:hidden"
      >
        {open ? (
          <X aria-hidden="true" className="h-5 w-5" />
        ) : (
          <Menu aria-hidden="true" className="h-5 w-5" />
        )}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-40"
            initial="hidden"
            animate="show"
            exit="hidden"
          >
            <motion.button
              type="button"
              aria-label="Close menu"
              className="absolute inset-0 cursor-default bg-black/40"
              variants={variants.backdrop}
              onClick={() => setOpen(false)}
            />

            <motion.div
              id={dialogId}
              role="dialog"
              aria-modal="true"
              className="absolute inset-y-0 right-0 flex w-full flex-col bg-brand-light p-6 text-brand-dark shadow-2xl dark:bg-brand-dark dark:text-brand-light"
              variants={variants.panel}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
              }
            >
              <div className="flex flex-1 flex-col items-center justify-center">
                <div className="flex justify-center">
                  <Image
                    src="/alifulton-logo-dark.svg"
                    alt="Ali Fulton logo"
                    width={72}
                    height={72}
                    className="h-10 w-auto dark:hidden"
                  />
                  <Image
                    src="/alifulton-logo-light.svg"
                    alt="Ali Fulton logo"
                    width={72}
                    height={72}
                    className="hidden h-10 w-auto dark:inline"
                  />
                </div>

                <nav aria-label="Mobile" className="mt-10">
                  <ul className="space-y-6 text-center">
                    {items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="no-underline block text-5xl font-medium tracking-tight text-brand-dark dark:text-brand-light"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              <div className="pt-6">
                <ButtonLink
                  href="#contact"
                  className="w-full justify-center"
                  onClick={() => setOpen(false)}
                >
                  Book a lesson
                </ButtonLink>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

