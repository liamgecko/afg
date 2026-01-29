import type { Metadata } from "next";
import { HeroHeader } from "@/components/blocks/hero-header";
import { GridWithImage } from "@/components/blocks/grid-with-image";
import { CardGridWithImages } from "@/components/blocks/card-grid-with-images";
import { TextImageBlock } from "@/components/blocks/text-image-block";
import { ImageHeroCard } from "@/components/blocks/image-hero-card";
import { TextBlock } from "@/components/blocks/text-block";
import { FaqBlock } from "@/components/blocks/faq-block";

export const metadata: Metadata = {
  title: "About me",
};

export default function AboutMePage() {
  return (
    <main className="min-h-dvh bg-brand-light font-sans dark:bg-brand-dark">
      <HeroHeader />
      <GridWithImage />
      <CardGridWithImages />
      <TextImageBlock
        variant="textLeft"
        eyebrow="So, you want to know more?"
        heading="Coaching built around your goals"
        body="Whether you’re starting out or sharpening for competitions, we’ll focus on simple changes that hold up on the course."
        imageSrc="/img-content-01.jpg"
        imageAlt="Golf coaching session"
      />
      <TextImageBlock
        variant="textRight"
        eyebrow="Between lessons"
        heading="Clear practice. Faster progress."
        body="You’ll leave with drills and checkpoints so you know exactly what to work on — and how to measure improvement."
        imageSrc="/img-content-02.jpg"
        imageAlt="Golf course"
      />
      <ImageHeroCard
        eyebrow="Lesson format"
        heading="Structured sessions with clear takeaways"
        body="We’ll work on the highest-impact changes first, then set simple drills so you keep progressing after you leave. Expect clear feedback, a focused practice plan, and a couple of checkpoints to track your improvement session to session."
        ctaLabel="Book a lesson"
        ctaHref="/lessons"
        imageSrc="/img-hero.jpg"
        imageAlt="Golf coaching"
      />
      <TextBlock
        eyebrow="Next step"
        heading="Ready to improve your golf?"
        paragraphs={[
          "Book a lesson and we’ll put a simple structure around your practice so you can make progress faster — and keep it.",
          "If you’re not sure where to start, we’ll diagnose your biggest pattern first and build a plan that fits your schedule, your goals, and the shots you want to hit.",
        ]}
        ctaLabel="Book a golf lesson"
        ctaHref="/lessons"
      />
      <FaqBlock />
    </main>
  );
}

