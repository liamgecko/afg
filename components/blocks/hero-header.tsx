import Image from "next/image";
import Link from "next/link";

import { HeroImageReveal } from "./hero-image-reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { DesktopNav } from "@/components/ui/desktop-nav";
import { ResponsiveMenu } from "@/components/ui/responsive-menu";

export function HeroHeader() {
  const menuItems = [
    { href: "/about-me", label: "About me" },
    { href: "/lessons", label: "Lessons" },
    { href: "/golf-tips", label: "Golf tips" },
    { href: "/contact", label: "Contact" },
  ] as const;

  return (
    <header className="mx-auto max-w-[1440px] text-brand-dark dark:text-brand-light lg:h-[860px]">
       <div className="grid grid-cols-1 gap-8 px-6 py-6 lg:grid-cols-2 lg:px-10 lg:py-8 pb-16 lg:pb-24 lg:h-full">
        {/* Left / content */}
        <div className="order-1 flex flex-col justify-between gap-10 lg:gap-16">
          <div className="flex items-center justify-between">
            <Link href="/" aria-label="Home" className="no-underline inline-flex">
              <Image
                src="/alifulton-logo-dark.svg"
                alt="Ali Fulton logo"
                width={56}
                height={56}
                className="h-10 w-auto dark:hidden"
                priority
              />
              <Image
                src="/alifulton-logo-light.svg"
                alt="Ali Fulton logo"
                width={56}
                height={56}
                className="hidden h-10 w-auto dark:inline"
                priority
              />
            </Link>

            <nav
              aria-label="Primary"
              className="hidden flex-1 justify-end md:flex xl:justify-center"
            >
              <DesktopNav items={[...menuItems]} />
            </nav>

            <ResponsiveMenu items={[...menuItems]} />
          </div>

          <div className="max-w-xl h-full">
            <div className="flex flex-col justify-center h-full">
                <div className="text-xs font-semibold uppercase tracking-[0.125em] text-brand-dark-grey dark:text-brand-dark-grey-alt">
                  Ali Fulton — PGA Golf Professional
                </div>
                <h1 className="mt-4">
                Elevate your golf to the next level.
                </h1>
                <p className="mt-4 max-w-prose text-brand-dark-grey dark:text-brand-dark-grey-alt">
                  Modern coaching, custom fitting, and practical tips to help you play better golf with confidence.
                </p>

                <div className="mt-12">
                  <ButtonLink href="/contact">Start your journey</ButtonLink>
                </div>
            </div>
          </div>
        </div>

        {/* Right / image */}
        <div className="order-2">
          <HeroImageReveal
            src="/img-hero.jpg"
            alt="Golf coach walking on the course"
          />
        </div>
      </div>
    </header>
  );
}

