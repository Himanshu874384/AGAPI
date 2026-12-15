import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind CSS classes safely without style conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format an integer amount in paise to Indian Rupee display (e.g., ₹1,200).
 * Uses en-IN grouping for lakhs/crores consistency.
 */
export function formatINR(amountPaise: number, showDecimals = false): string {
  const rupees = amountPaise / 100;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(rupees);
}

/**
 * Validate and normalize a 10-digit Indian mobile number (+91).
 * Returns null if invalid.
 */
export function normalizeIndianPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  const tenDigit = digits.startsWith("91") && digits.length === 12
    ? digits.slice(2)
    : digits.startsWith("0") && digits.length === 11
      ? digits.slice(1)
      : digits;

  if (!/^[6-9]\d{9}$/.test(tenDigit)) {
    return null;
  }
  return `+91${tenDigit}`;
}

/** Validate a 6-digit Indian PIN code (first digit 1-8). */
export function isValidIndianPinCode(pin: string): boolean {
  return /^[1-8]\d{5}$/.test(pin.trim());
}
