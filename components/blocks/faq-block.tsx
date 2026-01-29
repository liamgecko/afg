"use client";

import { Plus } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionContainer } from "@/components/ui/section-container";

export type FaqItem = {
  question: string;
  answer: string;
};

export const DEFAULT_FAQ_ITEMS: FaqItem[] = [
  {
    question: "Diverse coaching sessions",
    answer:
      "Each session is tailored to your goals—whether that’s improving ball striking, sharpening your short game, or building a repeatable swing under pressure.",
  },
  {
    question: "Professional support",
    answer:
      "You’ll get clear feedback, simple drills, and a practice plan you can follow between lessons to keep progress moving.",
  },
  {
    question: "Practice structure",
    answer:
      "We’ll focus on one or two high-impact changes at a time, so you always know what to work on and how to measure improvement.",
  },
  {
    question: "On-course transfer",
    answer:
      "Lessons aren’t just range fixes—expect strategy, shot selection, and decision-making so your work shows up when it matters.",
  },
];

export type FaqBlockProps = {
  eyebrow?: string;
  heading?: string;
  description?: string;
  items?: FaqItem[];
  defaultValue?: string;
};

export function FaqBlock({
  eyebrow = "FAQ",
  heading = "Questions, answered",
  description = "Everything you need to know before booking a lesson.",
  items = DEFAULT_FAQ_ITEMS,
  defaultValue,
}: FaqBlockProps) {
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

      <Accordion
        type="single"
        collapsible
        defaultValue={defaultValue}
        className="mt-10 w-full"
      >
        {items.map((item, idx) => (
          <AccordionItem
            key={`${item.question}-${idx}`}
            value={`item-${idx}`}
            className="border-black/10 first:border-t last:border-b dark:border-white/10"
          >
            <AccordionTrigger
              className={[
                "group py-5",
                "items-center justify-between",
                "hover:no-underline",
                "focus-visible:ring-2 focus-visible:ring-brand-lime focus-visible:ring-offset-2 focus-visible:ring-offset-brand-light dark:focus-visible:ring-offset-brand-dark",
                // Hide shadcn's default chevron icon.
                "[&>svg]:hidden",
              ].join(" ")}
            >
              <span className="flex-1 text-left text-balance text-[24px] font-bold leading-none text-brand-dark dark:text-brand-light xl:text-[28px]">
                {item.question}
              </span>

              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-brand-light-grey text-brand-dark dark:bg-brand-dark-accent dark:text-brand-light">
                <Plus
                  className="h-5 w-5 transition-transform duration-200 group-data-[state=open]:rotate-45"
                  aria-hidden="true"
                />
              </span>
            </AccordionTrigger>

            <AccordionContent className="pb-10">
                <p>{item.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <p className="mt-10 text-center">
        Have more questions?{" "}
        <Link href="/contact" className="inline-block pb-1 font-medium">
          Contact me
        </Link>
        .
      </p>
    </SectionContainer>
  );
}

