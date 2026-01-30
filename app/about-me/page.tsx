import type { Metadata } from "next";
import { HeroHeader } from "@/components/blocks/hero-header";
import { CardGridWithImages } from "@/components/blocks/card-grid-with-images";
import { TextImageBlock } from "@/components/blocks/text-image-block";
import { TextBlock } from "@/components/blocks/text-block";

export const metadata: Metadata = {
  title: "About me",
};

export default function AboutMePage() {
  return (
    <main className="min-h-dvh bg-brand-light font-sans dark:bg-brand-dark">
      <HeroHeader
        eyebrow="About Ali"
        heading="PGA golf coach in Fife"
        description="I coach golfers who want clear feedback and a simple plan that actually transfers to the course. If you’re ready to improve, I’d love to help."
        ctaLabel="Book now"
        ctaHref="/lessons"
        imageSrc="/img-hero.jpg"
        imageAlt="Ali Fulton on the course"
      />
      <TextImageBlock
        variant="textRight"
        eyebrow="About Ali"
        heading="PGA professional with a simple, results-first approach"
        body="My coaching is built around clarity. We’ll focus on one or two high‑impact changes, then I’ll give you drills you can actually follow and checkpoints so you know what “good” feels like. I keep things simple, practical, and geared towards the shots you want to hit—so your work on the range shows up when you’re playing."
        imageSrc="/img-content-02.jpg"
        imageAlt="Golf coaching"
      />
      <CardGridWithImages
        eyebrow="Coaching style"
        heading="What you can expect in a session"
        description="Straightforward coaching, clear checkpoints, and a plan you can trust."
        ctaLabel="Book now"
        ctaHref="/lessons"
        cards={[
          {
            kicker: "Experience",
            title: "Calm coaching, clear direction",
            description:
              "You’ll always know what we’re working on and why—no overload, just the moves that matter most for your ball flight.",
            iconKey: "goal",
          },
          {
            kicker: "Approach",
            title: "Fix patterns, not positions",
            description:
              "We target your common miss with simple feedback and drills that make improvement repeatable—under pressure and on the course.",
            iconKey: "radar",
          },
          {
            kicker: "Results",
            title: "Practice that turns into lower scores",
            description:
              "Leave with a practice structure and checkpoints so you can measure progress between lessons and see it in your scoring.",
            iconKey: "route",
          },
        ]}
      />
      <TextBlock
        eyebrow="Next step"
        heading="A bit more about Ali"
        paragraphs={[
          "My priority is to make coaching feel simple. You’ll get clear feedback, a couple of drills that fit your swing, and a plan you can actually stick to.",
          "If you’re new to lessons, don’t worry—I’ll meet you where you are, keep things relaxed, and focus on the changes that help you enjoy your golf more.",
        ]}
      />
    </main>
  );
}

