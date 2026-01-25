import { HeroHeader } from "@/components/blocks/hero-header";
import { BentoGrid } from "@/components/blocks/bento-grid";
import { TikTokCarousel } from "@/components/blocks/carousel";

export default function Home() {
  return (
    <div className="min-h-dvh bg-brand-light dark:bg-brand-dark">
      <HeroHeader />
      <BentoGrid />
      <TikTokCarousel />
    </div>
  );
}
