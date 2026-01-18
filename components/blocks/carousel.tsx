 "use client"

import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"
import { ButtonLink } from "../ui/button-link"

export type CarouselImage = {
  src: string
  alt: string
}

// Edit this list to control which images show up in the carousel.
export const DEFAULT_TIKTOK_CAROUSEL_IMAGES: CarouselImage[] = [
  { src: "/img-tiktok.jpg", alt: "TikTok slide 1" },
  { src: "/img-tiktok.jpg", alt: "TikTok slide 2" },
  { src: "/img-tiktok.jpg", alt: "TikTok slide 3" },
  { src: "/img-tiktok.jpg", alt: "TikTok slide 4" },
  { src: "/img-tiktok.jpg", alt: "TikTok slide 5" },
] 

export function TikTokCarousel({
  images = DEFAULT_TIKTOK_CAROUSEL_IMAGES,
}: {
  images?: CarouselImage[]
}) {
  const prefersReducedMotion = useReducedMotion()
  const ease = [0.16, 1, 0.3, 1] as const
  const upIn = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.35 },
        transition: { duration: 0.8, ease },
      }

  return (
    <section className="mx-auto w-full max-w-[1440px] px-6 pb-16 pt-10 lg:px-10 lg:pb-24">
        <motion.div className="mx-auto max-w-3xl text-center" {...upIn}>
            <h2>Learn between lessons</h2>
            <p className="text-brand-dark-grey dark:text-brand-light-grey mt-2">
                Drills, top tips, and on-course ideas. Keep improving even when you are not at the range.
            </p>
        </motion.div>
        <Carousel
            opts={{
            align: "start",
            loop: true,
            }}
            className="mx-auto w-full mt-10"
        >
            <CarouselContent>
            {images.map((img, index) => (
                <CarouselItem
                key={`${img.src}-${index}`}
                className="md:basis-1/2 lg:basis-1/4"
                >
                <div className="p-1">
                    <div className="relative aspect-3/4 overflow-hidden rounded-2xl bg-black/5">
                    <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    />
                     <div
                       aria-hidden="true"
                       className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-dark/0 to-brand-dark"
                     />
                    </div>
                </div>
                </CarouselItem>
            ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
        </Carousel>
         <div className="mt-12 text-center">
           <ButtonLink
             href="https://www.tiktok.com/@alitaylorgolf"
             target="_blank"
             rel="noreferrer"
             size="sm"
           >
             View all on TikTok
           </ButtonLink>
         </div>
    </section>
  )
}
