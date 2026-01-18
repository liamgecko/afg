import { HeroHeader } from "@/components/blocks/hero-header";
import { BentoGrid } from "@/components/blocks/bento-grid";
import { TikTokCarousel } from "@/components/blocks/carousel";
import { CallToAction } from "@/components/blocks/call-to-action";
import { Footer } from "@/components/blocks/footer";

export default function Home() {
  return (
    <div className="min-h-dvh bg-brand-light font-sans dark:bg-brand-dark">
      <HeroHeader />
      <BentoGrid />
      <TikTokCarousel />
      <CallToAction />
      <Footer />
    </div>
  );
}
