import type { Metadata } from "next";
import { HeroHeader } from "@/components/blocks/hero-header";
import { CardGridWithImages } from "@/components/blocks/card-grid-with-images";
import { ImageHeroCard } from "@/components/blocks/image-hero-card";
import { PricingBlock } from "@/components/blocks/pricing-block";
import { FaqBlock } from "@/components/blocks/faq-block";

export const metadata: Metadata = {
  title: "Lessons",
};

export default function LessonsPage() {
  return (
    <main className="min-h-dvh bg-brand-light font-sans dark:bg-brand-dark">
      <HeroHeader
        eyebrow="Golf lessons"
        heading="Lessons with clear takeaways"
        description="If you want a repeatable swing and lower scores, I’ll help you focus on the changes that matter most—then give you a simple plan to practise between sessions."
        ctaLabel="Book now"
        ctaHref="/contact"
      />
      <CardGridWithImages
        eyebrow="What we’ll work on"
        heading="Sessions built around your goals"
        description="Pick the focus for your lesson — we’ll keep it simple and measurable."
        ctaLabel={null}
        ctaHref={null}
      />
      <ImageHeroCard
        eyebrow="Lesson format"
        heading="Structured sessions with clear takeaways"
        ctaLabel="Book now"
        ctaHref="/contact"
        imageSrc="/img-hero.jpg"
        imageAlt="Golf coaching"
      />
      <PricingBlock />
      <FaqBlock />
    </main>
  );
}

