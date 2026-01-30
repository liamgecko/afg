import type { Metadata } from "next";
import { HeroHeader } from "@/components/blocks/hero-header";
import { TipsGrid } from "@/components/blocks/tips-grid";

export const metadata: Metadata = {
  title: "Golf tips",
};

export default function GolfTipsPage() {
  return (
    <main className="min-h-dvh bg-brand-light font-sans dark:bg-brand-dark">
      <HeroHeader
        eyebrow="Golf tips"
        heading="Tips to help you improve"
        description="Short, practical tips you can watch when it suits you. Try a drill, take it to the course, and bring questions to your next lesson."
        ctaLabel="Book now"
        ctaHref="/contact"
        imageSrc="/img-tiktok.jpg"
        imageAlt="Golf tips"
      />
      <TipsGrid />
    </main>
  );
}

