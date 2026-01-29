"use client";

import { motion, useReducedMotion } from "framer-motion";

import { ButtonLink } from "@/components/ui/button-link";
import { SectionContainer } from "@/components/ui/section-container";

export function BentoGrid() {
  const prefersReducedMotion = useReducedMotion();
  const ease = [0.16, 1, 0.3, 1] as const;

  const leftIn = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, x: -28 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true, amount: 0.35 },
        transition: { duration: 0.95, ease },
      };

  const rightIn = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, x: 28 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true, amount: 0.35 },
        transition: { duration: 0.95, ease, delay: 0.15 },
      };

  const upIn = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.35 },
        transition: { duration: 0.8, ease },
      };

  return (
    <SectionContainer>
      <motion.div className="mx-auto max-w-3xl text-center" {...upIn}>
        <div className="text-xs font-semibold uppercase tracking-[0.125em] text-brand-dark-grey dark:text-brand-dark-grey-alt">
          Coaching
        </div>
        <h2 className="mt-2">How I can help your golf game</h2>
        <p className="mt-2">
          Explore coaching, fitting, and daily tips designed to move your game
          forward.
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Row 1: full width */}
        <motion.article
          className="overflow-hidden rounded-2xl bg-white dark:bg-brand-dark-accent lg:col-span-12"
          {...leftIn}
        >
          <div className="grid grid-cols-1 items-stretch gap-10 p-4 lg:grid-cols-7 lg:gap-12">
            <div className="flex flex-col justify-center px-8 py-8 lg:col-span-4 lg:px-16">
              <div className="text-xs font-semibold uppercase tracking-[0.125em] text-brand-dark-grey dark:text-brand-dark-grey-alt">
                Personal golf coaching
              </div>
              <h3 className="mt-2">
                Structured sessions built around your goals, your swing, and
                measurable progress.
              </h3>
              <p className="mt-4 max-w-prose">
                Modern coaching, custom fitting, and practical tips to help you
                play better golf with confidence.
              </p>

              <div className="mt-12">
                <ButtonLink href="/lessons" size="sm">
                  Book a golf lesson
                </ButtonLink>
              </div>
            </div>

            <div className="relative min-h-[280px] overflow-hidden rounded-2xl bg-brand-light-grey lg:col-span-3 lg:min-h-[360px]">
              <img
                src="/img-content-01.jpg"
                alt="Golf coaching session"
                className="object-cover w-full rounded-2xl"
              />
            </div>
          </div>
        </motion.article>

        {/* Row 2: 2/3 + 1/3 */}
        <motion.article
          className="overflow-hidden rounded-2xl bg-[url('/img-content-02.jpg')] bg-cover bg-center lg:col-span-8"
          {...leftIn}
        >
          <div className="grid grid-cols-1 gap-8 p-4 sm:grid-cols-2 sm:items-stretch">
            <div className="flex">
              <div className="flex w-full flex-col rounded-2xl bg-white dark:bg-brand-dark-accent p-8">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.125em] text-brand-dark-grey dark:text-brand-dark-grey-alt">
                  About Ali
                </div>
                <h3 className="mt-2">
                  PGA professional focused on simple coaching, clear feedback,
                  and results you can trust.
                </h3>
                <p className="mt-4">
                  Modern coaching, custom fitting, and practical tips to help you
                  play better golf with confidence.
                </p>
              </div>

              <div className="mt-12">
                <ButtonLink href="/about-me" variant="secondary" size="sm">
                  More about me
                </ButtonLink>
              </div>
              </div>
            </div>

          </div>
        </motion.article>

        <motion.article
          className="rounded-2xl bg-white p-8 dark:bg-brand-dark-accent lg:col-span-4 lg:p-10"
          {...rightIn}
        >
          <div className="text-xs font-semibold uppercase tracking-[0.125em] text-brand-dark-grey dark:text-brand-dark-grey-alt">
            Top tips
          </div>
          <h3 className="mt-3">
            Short, practical drills and on-course ideas you can use today.
          </h3>
          <p className="mt-3">
            Modern coaching, custom fitting, and practical tips to help you play
            better golf with confidence.
          </p>

          <div className="mt-12">
            <ButtonLink href="/golf-tips" variant="secondary" size="sm">
              Browse golf tips
            </ButtonLink>
          </div>
        </motion.article>
      </div>
    </SectionContainer>
  );
}

