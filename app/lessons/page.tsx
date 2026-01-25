import type { Metadata } from "next";
import { HeroHeader } from "@/components/blocks/hero-header";

export const metadata: Metadata = {
  title: "Lessons",
};

export default function LessonsPage() {
  return (
    <main className="min-h-dvh bg-brand-light font-sans dark:bg-brand-dark">
      <HeroHeader />
    </main>
  );
}

