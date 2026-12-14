// General-purpose utilities.
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Strip a phone number down to its Nigerian 10-digit national part.
 * Accepts local (0803…), international (234…/+234…) or bare (803…) input.
 */
const nationalPart = (input: string): string => {
  let digits = (input || "").replace(/\D/g, "");
  if (digits.startsWith("234")) digits = digits.slice(3);
  else if (digits.startsWith("0")) digits = digits.slice(1);
  return digits.slice(0, 10);
};

/**
 * Format a Nigerian phone number for display: "+234 803 443 4328".
 * Works on partial input too (formats as the user types).
 *   "08034434328"    -> "+234 803 443 4328"
 *   "2348034434328"  -> "+234 803 443 4328"
 *   "+2348034434328" -> "+234 803 443 4328"
 *   "8034434328"     -> "+234 803 443 4328"
 */
export const formatPhoneNumber = (input: string): string => {
  const national = nationalPart(input);
  if (!national) return "";

  const groups = [
    national.slice(0, 3),
    national.slice(3, 6),
    national.slice(6, 10),
  ].filter(Boolean);

  return `+234 ${groups.join(" ")}`;
};

/**
 * Normalize a Nigerian phone number to E.164 ("+2348034434328"),
 * suitable for sending to the API or storing.
 */
export const toNigerianE164 = (input: string): string => {
  const national = nationalPart(input);
  return national ? `+234${national}` : "";
};

/** Merge class names, de-duplicating conflicting Tailwind utilities. */
export const cn = (...inputs: ClassValue[]): string => twMerge(clsx(inputs));

/** Capitalize the first letter of a string. */
export const capitalize = (text: string): string =>
  text ? text.charAt(0).toUpperCase() + text.slice(1) : "";

/** Truncate text to `max` characters, appending an ellipsis when cut. */
export const truncate = (text: string, max: number): string =>
  !text || text.length <= max
    ? text
    : `${text.slice(0, Math.max(0, max - 1)).trimEnd()}…`;
