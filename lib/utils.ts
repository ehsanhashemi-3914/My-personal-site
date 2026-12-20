import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Locale } from "@/lib/store";

/** Merge conditional class names, resolving Tailwind conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Writes digits the way the locale does: 2018 stays 2018, or becomes ۲۰۱۸. */
export function digits(value: string | number, locale: Locale) {
  const text = String(value);
  if (locale !== "fa") return text;
  return text.replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}
