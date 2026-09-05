import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility: merges Tailwind classes intelligently using clsx + tailwind-merge.
 * This is the standard shadcn/ui helper pattern.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
