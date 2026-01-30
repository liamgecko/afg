"use client";

import { motion, useReducedMotion } from "framer-motion";

import { ButtonLink } from "@/components/ui/button-link";

export type TextBlockProps = {
  eyebrow?: string;
  heading?: string;
  paragraphs?: string[];
  body?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export function TextBlock({
  eyebrow = "Get started",
  heading = "Simple coaching. Real progress.",
  paragraphs,
  body = "If you want clear feedback and a plan you can follow, book a lesson and we’ll build your swing around what actually matters for your game.",
  ctaLabel,
  ctaHref,
}: TextBlockProps) {
  const prefersReducedMotion = useReducedMotion();
  const ease = [0.16, 1, 0.3, 1] as const;

  const upIn = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.35 },
        transition: { duration: 0.8, ease },
      };

  return (
    <section className="mx-auto w-full max-w-6xl px-6 pb-16 pt-10 lg:px-10 lg:pb-24">
      <motion.div {...upIn}>
        <div className="text-xs font-semibold uppercase tracking-[0.125em] text-brand-dark-grey dark:text-brand-dark-grey-alt">
          {eyebrow}
        </div>
        <h2 className="mt-2">{heading}</h2>
        <div className="mt-4 space-y-4">
          {(paragraphs ?? [body]).map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {ctaLabel && ctaHref ? (
          <div className="mt-10">
            <ButtonLink href={ctaHref} size="sm">
              {ctaLabel}
            </ButtonLink>
          </div>
        ) : null}
      </motion.div>
    </section>
  );
}

