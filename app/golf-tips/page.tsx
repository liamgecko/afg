import type { Metadata } from "next";
import { HeroHeader } from "@/components/blocks/hero-header";

export const metadata: Metadata = {
  title: "Golf tips",
};

export default function GolfTipsPage() {
  return (
    <main className="min-h-dvh bg-brand-light font-sans dark:bg-brand-dark">
      <HeroHeader />
    </main>
  );
}

