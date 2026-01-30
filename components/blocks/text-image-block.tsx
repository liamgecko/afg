"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

import { ButtonLink } from "@/components/ui/button-link";
import { SectionContainer } from "@/components/ui/section-container";

export type TextImageVariant = "textLeft" | "textRight";

export type TextImageBlockProps = {
  variant?: TextImageVariant;
  eyebrow?: string;
  heading?: string;
  body?: string;
  ctaLabel?: string;
  ctaHref?: string;
  imageSrc?: string;
  imageAlt?: string;
};

export function TextImageBlock({
  variant = "textLeft",
  eyebrow = "Golf coaching",
  heading = "Simple changes that create lasting improvement",
  body = "We’ll build a swing that holds up on the course, plus a practice plan you can follow confidently between lessons.",
  ctaLabel,
  ctaHref,
  imageSrc = "/img-content-02.jpg",
  imageAlt = "Golf coaching",
}: TextImageBlockProps) {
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

  const isTextLeft = variant === "textLeft";

  return (
    <SectionContainer>
      <motion.div
        className="grid grid-cols-1 gap-10 xl:grid-cols-12 xl:items-center"
        {...upIn}
      >
        <div
          className={[
            "xl:col-span-6",
            isTextLeft ? "xl:order-1" : "xl:order-2",
          ].join(" ")}
        >
          <div className="flex flex-col justify-center">
            <div className="text-xs font-semibold uppercase tracking-[0.125em] text-brand-dark-grey dark:text-brand-dark-grey-alt">
              {eyebrow}
            </div>
            <h2 className="mt-2">{heading}</h2>
            <p className="mt-4 max-w-prose">{body}</p>

            {ctaLabel && ctaHref ? (
              <div className="mt-10">
                <ButtonLink href={ctaHref} size="sm">
                  {ctaLabel}
                </ButtonLink>
              </div>
            ) : null}
          </div>
        </div>

        <div
          className={[
            "xl:col-span-6",
            isTextLeft ? "xl:order-2" : "xl:order-1",
          ].join(" ")}
        >
          <div className="relative">
            <div className="relative z-10 min-h-[340px] overflow-hidden rounded-2xl bg-brand-light-grey dark:bg-brand-dark-accent sm:min-h-[420px] xl:min-h-[520px]">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                sizes="(max-width: 1280px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </SectionContainer>
  );
}

