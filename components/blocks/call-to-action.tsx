"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ButtonLink } from "@/components/ui/button-link";

export function CallToAction() {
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
    <section className="mx-auto w-full max-w-[1440px] px-6 lg:px-10">
      <div className="overflow-hidden rounded-3xl bg-brand-dark dark:bg-brand-dark-accent px-8 py-16 text-brand-light dark:text-brand-dark lg:px-16">
        <motion.div className="mx-auto max-w-3xl text-center" {...upIn}>
          <div className="text-xs font-semibold uppercase tracking-[0.125em] text-brand-dark-grey-alt">
            Ready to get started?
          </div>
          <h2 className="mt-2 text-brand-light">
            Book your lesson today and take the next step in your golf.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-brand-dark-grey-alt">
            One-to-one coaching from £X, built around your swing, your goals, and
            your pace of improvement.
          </p>

          <div className="mt-10">
            <ButtonLink href="/lessons">Book a golf lesson</ButtonLink>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

