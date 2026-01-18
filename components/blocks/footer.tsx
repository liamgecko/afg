import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-brand-light text-brand-dark dark:bg-brand-dark dark:text-brand-light">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-14">
        <div className="flex justify-center">
          <Image
            src="/alifulton-logo-dark.svg"
            alt="Ali Fulton logo"
            width={88}
            height={88}
            className="h-12 w-auto dark:hidden"
          />
          <Image
            src="/alifulton-logo-light.svg"
            alt="Ali Fulton logo"
            width={88}
            height={88}
            className="hidden h-12 w-auto dark:inline"
          />
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 text-center text-brand-dark-grey dark:text-brand-light-grey sm:flex-row sm:gap-6">
          <Link
            href="mailto:info@alifultongolf.com"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime focus-visible:ring-offset-2 focus-visible:ring-offset-brand-light dark:focus-visible:ring-offset-brand-dark"
          >
            info@alifultongolf.com
          </Link>

          <span aria-hidden="true" className="hidden h-6 w-px bg-current/25 sm:block" />

          <Link
            href="https://www.tiktok.com/@alitaylorgolf"
            target="_blank"
            rel="noreferrer"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime focus-visible:ring-offset-2 focus-visible:ring-offset-brand-light dark:focus-visible:ring-offset-brand-dark"
          >
            Follow me on TikTok
          </Link>
        </div>
      </div>
    </footer>
  );
}

