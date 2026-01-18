import Link, { type LinkProps } from "next/link";
import { type ComponentPropsWithoutRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonLinkVariants = cva(
  "no-underline inline-flex items-center justify-center rounded-full font-bold uppercase tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime focus-visible:ring-offset-2 focus-visible:ring-offset-brand-light dark:focus-visible:ring-offset-brand-dark leading-[1] border border-transparent",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-lime text-brand-dark hover:bg-brand-lime/90 active:bg-brand-lime/85",
        secondary:
          "bg-brand-light-grey text-brand-dark hover:bg-brand-light-grey/90 active:bg-brand-light-grey/85 dark:bg-brand-dark-accent dark:text-brand-light dark:border-brand-light dark:hover:bg-brand-light/5 dark:active:bg-brand-light/5",
      },
      size: {
        lg: "px-8 py-4 text-sm",
        sm: "px-6 py-3 text-xs",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "lg",
    },
  },
);

export type ButtonLinkProps = LinkProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof LinkProps | "href"> &
  VariantProps<typeof buttonLinkVariants> & {
    disabled?: boolean;
  };

export function ButtonLink({
  className,
  variant,
  size,
  disabled,
  tabIndex,
  "aria-disabled": ariaDisabled,
  ...props
}: ButtonLinkProps) {
  const isDisabled = disabled ?? ariaDisabled === true;

  return (
    <Link
      {...props}
      aria-disabled={isDisabled || undefined}
      tabIndex={isDisabled ? -1 : tabIndex}
      className={cn(
        buttonLinkVariants({ variant, size }),
        isDisabled && "pointer-events-none opacity-50",
        className,
      )}
    />
  );
}

