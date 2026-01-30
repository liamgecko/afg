import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

export type SectionContainerProps = ComponentPropsWithoutRef<"section">;

export function SectionContainer({ className, ...props }: SectionContainerProps) {
  return (
    <section
      {...props}
      className={cn(
        "mx-auto w-full max-w-[1440px] px-6 pb-16 pt-10 lg:px-10 lg:pb-24",
        className,
      )}
    />
  );
}

