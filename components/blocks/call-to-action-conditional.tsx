"use client";

import { usePathname } from "next/navigation";

import { CallToAction } from "@/components/blocks/call-to-action";

export function CallToActionConditional() {
  const pathname = usePathname();
  if (pathname === "/contact" || pathname.startsWith("/contact/")) return null;
  return <CallToAction />;
}

