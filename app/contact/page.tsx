import type { Metadata } from "next";
import { ContactHero } from "@/components/blocks/contact-hero";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <main className="min-h-dvh bg-brand-light font-sans dark:bg-brand-dark">
      <ContactHero />
    </main>
  );
}

