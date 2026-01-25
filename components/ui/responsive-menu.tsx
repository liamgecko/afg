"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button-link";

export type MenuItem = { href: string; label: string };

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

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
  const scrollYRef = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // lock page scroll (works on iOS too)
  useEffect(() => {
    if (!open) return;
    scrollYRef.current = window.scrollY;

    const html = document.documentElement;
    const body = document.body;

    // Prevent layout shift when scrollbars disappear (mostly desktop).
    const scrollbarWidth = window.innerWidth - html.clientWidth;

    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPosition = body.style.position;
    const prevBodyTop = body.style.top;
    const prevBodyLeft = body.style.left;
    const prevBodyRight = body.style.right;
    const prevBodyWidth = body.style.width;
    const prevBodyPaddingRight = body.style.paddingRight;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollYRef.current}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.position = prevBodyPosition;
      body.style.top = prevBodyTop;
      body.style.left = prevBodyLeft;
      body.style.right = prevBodyRight;
      body.style.width = prevBodyWidth;
      body.style.paddingRight = prevBodyPaddingRight;

      window.scrollTo(0, scrollYRef.current);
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
                          className={[
                            "no-underline relative inline-block pb-2 text-5xl font-medium tracking-tight",
                            "text-brand-dark dark:text-brand-light",
                            "after:absolute after:bottom-0 after:left-0 after:h-1 after:w-full after:origin-left after:bg-brand-lime after:transition-transform after:duration-200",
                            isActivePath(pathname, item.href)
                              ? "after:scale-x-100 text-brand-dark dark:text-white"
                              : "after:scale-x-0 hover:after:scale-x-100",
                          ].join(" ")}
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
                  href="/lessons"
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

