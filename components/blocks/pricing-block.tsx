"use client";

import { Check } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { ButtonLink } from "@/components/ui/button-link";
import { SectionContainer } from "@/components/ui/section-container";

export type PricingPlan = {
  name: string;
  price: string;
  priceSuffix?: string;
  description: string;
  features: string[];
  ctaLabel?: string | null;
  ctaHref?: string | null;
  featured?: boolean;
};

export const DEFAULT_PRICING_PLANS: PricingPlan[] = [
  {
    name: "Single lesson",
    price: "£X",
    priceSuffix: " / session",
    description:
      "A focused 1:1 session with clear feedback, drills, and a takeaway plan.",
    features: [
      "60 minute coaching session",
      "Video checkpoints (if useful)",
      "Personal practice plan",
    ],
    ctaLabel: "Book now",
    ctaHref: "/lessons",
  },
  {
    name: "Lesson bundle",
    price: "£X",
    priceSuffix: " / pack",
    description:
      "Best for consistent progress — build a plan over multiple sessions.",
    features: [
      "Multiple sessions at a reduced rate",
      "Progress checkpoints each lesson",
      "Practice plan updated between sessions",
    ],
    ctaLabel: "Book now",
    ctaHref: "/lessons",
    featured: true,
  },
  {
    name: "On-course session",
    price: "£X",
    priceSuffix: " / round",
    description:
      "Take your work to the course — strategy, decisions, and scoring habits.",
    features: [
      "Course management & shot selection",
      "Wedges & putting in real situations",
      "Simple scoring strategy",
    ],
    ctaLabel: "Book now",
    ctaHref: "/contact",
  },
];

export type PricingBlockProps = {
  eyebrow?: string;
  heading?: string;
  description?: string;
  plans?: PricingPlan[];
  customHeading?: string;
  customDescription?: string;
  customCtaLabel?: string | null;
  customCtaHref?: string | null;
};

export function PricingBlock({
  eyebrow = "Pricing",
  heading = "Choose the right option for you",
  description = "Simple options to suit your goals — from one-off lessons to ongoing coaching.",
  plans = DEFAULT_PRICING_PLANS,
  customHeading = "Want something more custom?",
  customDescription = "If you’re looking for a tailored package (longer sessions, on-course coaching, or a structured plan over time), get in touch and we’ll build the right option for you.",
  customCtaLabel = "Contact me",
  customCtaHref = "/contact",
}: PricingBlockProps) {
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
      <motion.div className="mx-auto max-w-3xl text-center" {...upIn}>
        <div className="text-xs font-semibold uppercase tracking-[0.125em] text-brand-dark-grey dark:text-brand-dark-grey-alt">
          {eyebrow}
        </div>
        <h2 className="mt-2">{heading}</h2>
        <p className="mt-2">{description}</p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className="rounded-2xl bg-white p-8 dark:bg-brand-dark-accent"
          >
            <div className="text-xs font-semibold uppercase tracking-[0.125em] text-brand-dark-grey dark:text-brand-dark-grey-alt">
              {plan.name}
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <div className="text-[40px] font-black leading-none tracking-[-0.105rem] text-brand-dark dark:text-brand-light">
                {plan.price}
              </div>
              {plan.priceSuffix ? (
                <div className="text-sm text-brand-dark-grey dark:text-brand-dark-grey-alt">
                  {plan.priceSuffix}
                </div>
              ) : null}
            </div>

            <p className="mt-4">{plan.description}</p>

            <ul className="mt-6 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-lime text-brand-dark ring-1 ring-black/5 dark:bg-brand-dark dark:text-brand-lime dark:ring-white/10">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-[1rem] leading-normal text-brand-dark-grey dark:text-brand-dark-grey-alt">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            {plan.ctaLabel && plan.ctaHref ? (
              <div className="mt-8">
                <ButtonLink href={plan.ctaHref} size="sm">
                  {plan.ctaLabel}
                </ButtonLink>
              </div>
            ) : null}
          </article>
        ))}
      </div>

      <div className="mx-auto mt-14 max-w-3xl text-center">
        <h3>{customHeading}</h3>
        <p className="mt-3">{customDescription}</p>

        {customCtaLabel && customCtaHref ? (
          <div className="mt-8">
            <ButtonLink href={customCtaHref} variant="secondary" size="sm">
              {customCtaLabel}
            </ButtonLink>
          </div>
        ) : null}
      </div>
    </SectionContainer>
  );
}

