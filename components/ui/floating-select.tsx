"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

export type FloatingSelectVariant = "light" | "dark";

export type FloatingSelectOption = {
  value: string;
  label: string;
};

export type FloatingSelectProps = {
  label: string;
  options: FloatingSelectOption[];
  required?: boolean;
  variant?: FloatingSelectVariant;
  className?: string;
} & Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "className" | "children">;

export default function FloatingSelect({
  label,
  options,
  required = false,
  variant = "light",
  className,
  ...props
}: FloatingSelectProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);
  const selectRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const el = selectRef.current;
    if (el) setHasValue(el.value.length > 0);
  }, []);

  // Keep floating label in sync for controlled selects.
  useEffect(() => {
    if (props.value === undefined) return;
    setHasValue(String(props.value).length > 0);
  }, [props.value]);

  const isFloating = isFocused || hasValue;

  const baseSelectClasses =
    variant === "dark"
      ? "w-full appearance-none border-b border-white/35 bg-transparent px-0 text-white placeholder:text-transparent transition-colors focus:border-white focus:outline-none"
      : "w-full appearance-none border-b border-brand-dark/25 bg-transparent px-0 text-brand-dark placeholder:text-transparent transition-colors focus:border-brand-dark focus:outline-none dark:border-white/20 dark:text-brand-light dark:focus:border-white";

  const paddingClasses = "pt-5 pb-2 pr-10";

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

      <select
        {...props}
        ref={selectRef}
        className={cn(baseSelectClasses, paddingClasses)}
        onFocus={(e) => {
          setIsFocused(true);
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          setIsFocused(false);
          const el = selectRef.current;
          if (el) setHasValue(el.value.length > 0);
          props.onBlur?.(e);
        }}
        onChange={(e) => {
          setHasValue(e.target.value.length > 0);
          props.onChange?.(e);
        }}
      >
        <option value="" disabled hidden />
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      <ChevronDown
        className={cn(
          "pointer-events-none absolute right-0 top-1/2 h-5 w-5 -translate-y-1/2",
          variant === "dark"
            ? "text-white/65"
            : "text-brand-dark-grey dark:text-brand-dark-grey-alt",
        )}
        aria-hidden="true"
      />
    </div>
  );
}

