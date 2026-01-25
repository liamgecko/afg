"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type DesktopNavItem = { href: string; label: string };

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function DesktopNav({ items }: { items: DesktopNavItem[] }) {
  const pathname = usePathname();

  return (
    <ul className="flex items-center gap-8 text-sm font-medium uppercase tracking-wide text-brand-dark-grey dark:text-brand-light-grey">
      {items.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              className={[
                "no-underline relative pb-1",
                "text-brand-dark-grey dark:text-brand-dark-grey-alt",
                "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:bg-brand-lime after:transition-transform after:duration-200",
                active ? "after:scale-x-100 text-brand-dark dark:text-white" : "after:scale-x-0 hover:after:scale-x-100",
              ].join(" ")}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

