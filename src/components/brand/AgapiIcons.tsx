import * as React from "react";
import { cn } from "@/lib/utils";

interface IconProps {
  className?: string;
}

/**
 * Custom theme-aligned dual-tone vector icons strictly following DESIGN.md:
 * - #0d0c22 primary crisp strokes (1.75px)
 * - #ea4c89 accent highlights & #fdedf3 / #f9ccdd soft tints
 */
export function NursingCareIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("h-6 w-6", className)}
    >
      <rect x="4" y="8" width="24" height="18" rx="5" fill="#fdedf3" />
      <rect
        x="4"
        y="8"
        width="24"
        height="18"
        rx="5"
        stroke="#0d0c22"
        strokeWidth="1.75"
      />
      <path
        d="M12 8V6.5C12 5.12 13.12 4 14.5 4H17.5C18.88 4 20 5.12 20 6.5V8"
        stroke="#0d0c22"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M9.5 17H13L14.8 13.5L17.4 20.5L19.2 17H22.5"
        stroke="#ea4c89"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PhysioMobilityIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("h-6 w-6", className)}
    >
      <circle cx="20" cy="8" r="3.5" fill="#fdedf3" stroke="#0d0c22" strokeWidth="1.75" />
      <path
        d="M8 24C10.5 18 14.5 14 21 14C23.2 14 25 14.8 26.5 16"
        stroke="#0d0c22"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M13 26L16.5 18.5L21 21.5L20 27"
        stroke="#0d0c22"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16.5" cy="18.5" r="2.75" fill="#ea4c89" />
    </svg>
  );
}

export function PathologyKitIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("h-6 w-6", className)}
    >
      <path
        d="M12 5H20V9L23.5 22.5C24.1 24.8 22.4 27 20 27H12C9.6 27 7.9 24.8 8.5 22.5L12 9V5Z"
        fill="#fdedf3"
        stroke="#0d0c22"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M10.5 5H21.5" stroke="#0d0c22" strokeWidth="1.75" strokeLinecap="round" />
      <path
        d="M10.5 18.5H21.5"
        stroke="#ea4c89"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="16" cy="22" r="2" fill="#ea4c89" />
    </svg>
  );
}

export function CompanionshipIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("h-6 w-6", className)}
    >
      <path
        d="M5 10C5 7.24 7.24 5 10 5H20C22.76 5 25 7.24 25 10V16C25 18.76 22.76 21 20 21H13L8 25V21H10C7.24 21 5 18.76 5 16V10Z"
        fill="#fdedf3"
        stroke="#0d0c22"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="11.5" cy="13" r="1.5" fill="#ea4c89" />
      <circle cx="15.5" cy="13" r="1.5" fill="#ea4c89" />
      <circle cx="19.5" cy="13" r="1.5" fill="#ea4c89" />
      <path
        d="M20 24.5C22.5 24.5 27 23.2 27 18.5V14.5"
        stroke="#0d0c22"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function VerifiedShieldIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("h-6 w-6", className)}
    >
      <path
        d="M16 3.5L26 7.5V15C26 21.4 21.7 26.6 16 28.5C10.3 26.6 6 21.4 6 15V7.5L16 3.5Z"
        fill="#fdedf3"
        stroke="#0d0c22"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M11.8 16L14.7 18.9L20.5 13"
        stroke="#ea4c89"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FamilyUpdateIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("h-6 w-6", className)}
    >
      <rect
        x="5"
        y="5"
        width="22"
        height="22"
        rx="6"
        fill="#fdedf3"
        stroke="#0d0c22"
        strokeWidth="1.75"
      />
      <path
        d="M10.5 12H21.5M10.5 17H17.5M10.5 22H15"
        stroke="#0d0c22"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="21" cy="20" r="3" fill="#ea4c89" />
    </svg>
  );
}

export function TransparentRupeeIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("h-6 w-6", className)}
    >
      <circle
        cx="16"
        cy="16"
        r="11.5"
        fill="#fdedf3"
        stroke="#0d0c22"
        strokeWidth="1.75"
      />
      <path
        d="M12 10.5H20M12 14.5H20M12 10.5H15C17 10.5 18 11.7 18 13.2C18 15 16.8 16.5 14.5 16.5H12L18.5 22.5"
        stroke="#ea4c89"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function KanpurPinIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("h-6 w-6", className)}
    >
      <path
        d="M16 4C11.03 4 7 8.03 7 13C7 19.8 16 28 16 28C16 28 25 19.8 25 13C25 8.03 20.97 4 16 4Z"
        fill="#fdedf3"
        stroke="#0d0c22"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="13" r="3.5" fill="#ea4c89" />
    </svg>
  );
}
