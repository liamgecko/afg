"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { ButtonLink } from "@/components/ui/button-link";
import { SectionContainer } from "@/components/ui/section-container";

export type ImageHeroCardProps = {
  eyebrow?: string;
  heading?: string;
  body?: string;
  ctaLabel?: string;
  ctaHref?: string;
  imageSrc?: string;
  imageAlt?: string;
};

export function ImageHeroCard({
  eyebrow = "Golf coaching",
  heading = "A lesson that fits your game",
  body = "Clear feedback, simple drills, and a practice plan you can actually follow. We’ll focus on the moves that matter most for your ball flight, then give you checkpoints so you know what “good” feels like. You’ll leave with a clear next step — and a way to measure progress between sessions.",
  ctaLabel = "Book a lesson",
  ctaHref = "/lessons",
  imageSrc = "/img-hero.jpg",
  imageAlt = "Golf coaching session",
}: ImageHeroCardProps) {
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
    <SectionContainer>
      <motion.div
        className="relative overflow-hidden rounded-3xl bg-brand-light-grey dark:bg-brand-dark-accent"
        {...upIn}
      >
        <div className="relative h-[600px] w-full">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 90vw"
            className="object-cover"
            priority={false}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-b from-brand-dark/0 to-brand-dark/55 dark:to-brand-dark/70"
          />
        </div>

        <div className="pointer-events-none absolute inset-0 p-4">
          <div className="pointer-events-auto h-full w-full max-w-[520px] rounded-3xl bg-white/95 p-7 backdrop-blur-sm dark:bg-brand-dark-accent/95 sm:p-10">
            <div className="flex h-full flex-col">
              <div className="flex-1">
                <div className="text-xs font-semibold uppercase tracking-[0.125em] text-brand-dark-grey dark:text-brand-dark-grey-alt">
                  {eyebrow}
                </div>

                <h2 className="mt-2">{heading}</h2>

                <p className="mt-6 max-w-prose">{body}</p>
              </div>

              <div className="mt-8">
                <ButtonLink href={ctaHref} size="lg" className="gap-3">
                  <span>{ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </SectionContainer>
  );
}

