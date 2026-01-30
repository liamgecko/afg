"use client";

import Image from "next/image";
import { Goal, Radar, Route } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { ButtonLink } from "@/components/ui/button-link";
import { SectionContainer } from "@/components/ui/section-container";

const ICONS = {
  goal: Goal,
  radar: Radar,
  route: Route,
} as const;

export type CardGridIconKey = keyof typeof ICONS;

type CardGridItem = {
  kicker: string;
  title: string;
  description: string;
  iconKey: CardGridIconKey;
  imageSrc?: string;
  imageAlt?: string;
};

export const DEFAULT_CARD_GRID_WITH_IMAGES: CardGridItem[] = [
  {
    kicker: "For beginners",
    title: "Build a repeatable swing",
    description:
      "Understand the fundamentals and create a simple swing you can trust under pressure.",
    iconKey: "goal",
  },
  {
    kicker: "For improvers",
    title: "Fix patterns, not positions",
    description:
      "Target your common miss with clear feedback and drills that translate to the course.",
    iconKey: "radar",
  },
  {
    kicker: "For competitors",
    title: "Score better on the course",
    description:
      "Dial in strategy, wedges, and putting so your practice turns into lower scores.",
    iconKey: "route",
  },
];

export type CardGridWithImagesProps = {
  eyebrow?: string;
  heading?: string;
  description?: string;
  ctaLabel?: string | null;
  ctaHref?: string | null;
  cards?: CardGridItem[];
};

export function CardGridWithImages({
  eyebrow = "Coaching",
  heading = "Coaching for every level",
  description = "Choose the focus that matches where your game is right now.",
  ctaLabel = "Book a golf lesson",
  ctaHref = "/lessons",
  cards = DEFAULT_CARD_GRID_WITH_IMAGES,
}: CardGridWithImagesProps) {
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
        className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
        {...upInDelayed}
      >
        {cards.map((card) => {
          const Icon = ICONS[card.iconKey];
          return (
            <article
              key={`${card.kicker}-${card.title}`}
              className="rounded-2xl bg-white p-9 dark:bg-brand-dark-accent"
            >
              <div className="flex items-start justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-lime text-brand-dark ring-1 ring-black/5 dark:bg-brand-dark dark:text-brand-lime dark:ring-white/10">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
              </div>

              <div className="mt-10">
                <div className="text-xs font-semibold uppercase tracking-[0.125em] text-brand-dark-grey dark:text-brand-dark-grey-alt">
                  {card.kicker}
                </div>
                <h3 className="mt-3">{card.title}</h3>
                <p className="mt-4">{card.description}</p>
              </div>

              {card.imageSrc ? (
                <div className="mt-10 overflow-hidden rounded-xl bg-brand-light-grey dark:bg-brand-dark">
                  <div className="relative aspect-video w-full">
                    <Image
                      src={card.imageSrc}
                      alt={card.imageAlt ?? ""}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              ) : null}
            </article>
          );
        })}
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

