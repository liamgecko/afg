"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export type FloatingInputVariant = "light" | "dark";

export type FloatingInputProps = {
  label: string;
  required?: boolean;
  isTextarea?: boolean;
  variant?: FloatingInputVariant;
  className?: string;
  rows?: number;
} & Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "className" | "children"
> &
  Omit<
    React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    "className" | "children"
  >;

export default function FloatingInput({
  label,
  required = false,
  isTextarea = false,
  variant = "light",
  className,
  rows,
  ...props
}: FloatingInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = inputRef.current;
    if (el) setHasValue(el.value.length > 0);
  }, []);

  const isFloating = isFocused || hasValue;

  const baseInputClasses =
    variant === "dark"
      ? "w-full border-b border-white/35 bg-transparent px-0 text-white placeholder:text-transparent transition-colors focus:border-white focus:outline-none"
      : "w-full border-b border-brand-dark/25 bg-transparent px-0 text-brand-dark placeholder:text-transparent transition-colors focus:border-brand-dark focus:outline-none dark:border-white/20 dark:text-brand-light dark:focus:border-white";

  const paddingClasses = "pt-5 pb-2";

  const commonHandlers = {
    onFocus: (e: any) => {
      setIsFocused(true);
      // @ts-expect-error passthrough
      props.onFocus?.(e);
    },
    onBlur: (e: any) => {
      setIsFocused(false);
      const el = inputRef.current;
      if (el) setHasValue(el.value.length > 0);
      // @ts-expect-error passthrough
      props.onBlur?.(e);
    },
    onChange: (e: any) => {
      setHasValue(e.target.value.length > 0);
      // @ts-expect-error passthrough
      props.onChange?.(e);
    },
  };

  const labelClasses = cn(
    "pointer-events-none absolute left-0 transition-all duration-200",
    variant === "dark"
      ? "text-white/55"
      : "text-brand-dark-grey dark:text-brand-dark-grey-alt",
    isFloating ? "-top-1 text-xs" : "top-2 text-base",
  );

  return (
    <div className={cn("relative", className)}>
      <label htmlFor={props.id} className={labelClasses}>
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </label>

      {isTextarea ? (
        <textarea
          {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
          ref={inputRef as React.RefObject<HTMLTextAreaElement>}
          rows={rows}
          className={cn(baseInputClasses, paddingClasses, "resize-none")}
          {...commonHandlers}
        />
      ) : (
        <input
          {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
          ref={inputRef as React.RefObject<HTMLInputElement>}
          className={cn(baseInputClasses, paddingClasses)}
          {...commonHandlers}
        />
      )}
    </div>
  );
}

