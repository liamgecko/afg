"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

type HeroImageRevealProps = {
  src: string;
  alt: string;
};

export function HeroImageReveal({ src, alt }: HeroImageRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative aspect-4/5 w-full overflow-hidden rounded-2xl bg-brand-light lg:aspect-auto lg:h-full">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        priority
        sizes="(min-width: 1024px) 50vw, 100vw"
      />

      {!prefersReducedMotion ? (
        <>
          {/* Layer 1: dark grey wipe */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-brand-light dark:bg-brand-dark"
            initial={{ x: 0 }}
            animate={{ x: "-100%" }}
            transition={{
              duration: 1.3,
              delay: 0.45,
              // Fast start, slow finish
              ease: [0.16, 1, 0.3, 1],
            }}
          />

          {/* Layer 2: lime wipe (starts slightly later) */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-brand-lime"
            initial={{ x: 0 }}
            animate={{ x: "-100%" }}
            transition={{
              duration: 1.3,
              delay: 0.55,
              // Match layer 1 easing for a cohesive reveal
              ease: [0.16, 1, 0.3, 1],
            }}
          />
        </>
      ) : null}
    </div>
  );
}

