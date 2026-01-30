import Image from "next/image";

import { SectionContainer } from "@/components/ui/section-container";

export type TipsGridItem = {
  src: string;
  alt: string;
};

export const DEFAULT_TIPS_GRID_ITEMS: TipsGridItem[] = [
  { src: "/img-tiktok.jpg", alt: "Golf tip 1" },
  { src: "/img-tiktok.jpg", alt: "Golf tip 2" },
  { src: "/img-tiktok.jpg", alt: "Golf tip 3" },
  { src: "/img-tiktok.jpg", alt: "Golf tip 4" },
  { src: "/img-tiktok.jpg", alt: "Golf tip 5" },
  { src: "/img-tiktok.jpg", alt: "Golf tip 6" },
  { src: "/img-tiktok.jpg", alt: "Golf tip 7" },
  { src: "/img-tiktok.jpg", alt: "Golf tip 8" },
];

export type TipsGridProps = {
  eyebrow?: string;
  heading?: string;
  description?: string;
  items?: TipsGridItem[];
};

export function TipsGrid({
  eyebrow = "Golf tips",
  heading = "Keep improving between lessons",
  description = "Short, practical drills and on-course ideas you can use today.",
  items = DEFAULT_TIPS_GRID_ITEMS,
}: TipsGridProps) {
  return (
    <SectionContainer>
      <div className="mx-auto max-w-3xl text-center">
        <div className="text-xs font-semibold uppercase tracking-[0.125em] text-brand-dark-grey dark:text-brand-dark-grey-alt">
          {eyebrow}
        </div>
        <h2 className="mt-2">{heading}</h2>
        <p className="mt-2">{description}</p>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
        {items.map((item, index) => (
          <div
            key={`${item.src}-${index}`}
            className="relative aspect-3/4 overflow-hidden rounded-2xl bg-black/5"
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-b from-brand-dark/0 to-brand-dark"
            />
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}

