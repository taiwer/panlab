import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function to merge Tailwind CSS classes safely.
 * This makes it easier to manage dynamic class names and overrides,
 * which is the standard approach in modern React + Tailwind applications.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
