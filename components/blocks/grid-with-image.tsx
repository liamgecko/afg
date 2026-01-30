"use client";

import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { CreditCard, ShieldCheck, Wallet, Layers3 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { ButtonLink } from "@/components/ui/button-link";
import { SectionContainer } from "@/components/ui/section-container";

type GridWithImageCard = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const DEFAULT_GRID_WITH_IMAGE_CARDS: GridWithImageCard[] = [
  {
    title: "1:1 coaching sessions",
    description:
      "Clear goals, simple drills, and feedback that actually changes your ball flight.",
    icon: ShieldCheck,
  },
  {
    title: "Personalised lesson plans",
    description:
      "A structured plan between sessions so you always know what to practice (and why).",
    icon: Wallet,
  },
  {
    title: "Technique + strategy",
    description:
      "Build a repeatable swing and learn smarter on-course decisions to lower scores.",
    icon: CreditCard,
  },
  {
    title: "Measurable progress",
    description:
      "Track improvements over time with simple checkpoints that keep you moving forward.",
    icon: Layers3,
  },
];

export type GridWithImageProps = {
  eyebrow?: string;
  heading?: string;
  description?: string;
  ctaLabel?: string | null;
  ctaHref?: string | null;
  imageSrc?: string;
  imageAlt?: string;
  cards?: GridWithImageCard[];
};

export function GridWithImage({
  eyebrow = "Golf coaching",
  heading = "Golf coaching that makes you better",
  description = "Simple, structured sessions built around your swing and your goals.",
  ctaLabel = "Book a golf lesson",
  ctaHref = "/lessons",
  imageSrc = "/img-content-01.jpg",
  imageAlt = "Golf coaching session",
  cards = DEFAULT_GRID_WITH_IMAGE_CARDS,
}: GridWithImageProps) {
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

  const upInDelayed = prefersReducedMotion
    ? {}
    : {
        ...upIn,
        transition: { duration: 0.8, ease, delay: 0.08 },
      };

  return (
    <SectionContainer>
      <motion.div className="mx-auto max-w-3xl text-center" {...upIn}>
        <div className="text-xs font-semibold uppercase tracking-[0.125em] text-brand-dark-grey dark:text-brand-dark-grey-alt">
          {eyebrow}
        </div>
        <h2 className="mt-2">{heading}</h2>
        <p className="mt-2">{description}</p>
      </motion.div>

      <motion.div
        className="mt-10 grid grid-cols-1 gap-6 xl:grid-cols-12"
        {...upInDelayed}
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:col-span-6">
          {cards.slice(0, 4).map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className="min-h-[220px] rounded-2xl bg-white p-8 dark:bg-brand-dark-accent"
              >
                <div className="flex items-start justify-between">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-lime text-brand-dark ring-1 ring-black/5 dark:bg-brand-dark dark:text-brand-lime dark:ring-white/10">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <div className="mt-10">
                  <div className="text-[18px] font-semibold leading-[1.15] tracking-[-0.02rem] text-brand-dark dark:text-brand-light">
                    {card.title}
                  </div>
                  <div className="mt-3 text-[14px] leading-[1.35] text-brand-dark-grey dark:text-brand-dark-grey-alt">
                    {card.description}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <article className="relative min-h-[420px] overflow-hidden rounded-2xl bg-brand-light-grey dark:bg-brand-dark-accent xl:col-span-6 xl:min-h-[520px]">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 1280px) 100vw, 50vw"
            className="object-cover"
            priority={false}
          />
        </article>
      </motion.div>

      {ctaLabel && ctaHref ? (
        <div className="mt-12 text-center">
          <ButtonLink href={ctaHref} size="sm">
            {ctaLabel}
          </ButtonLink>
        </div>
      ) : null}
    </SectionContainer>
  );
}

