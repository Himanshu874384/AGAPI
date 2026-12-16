import * as React from "react";
import { cn } from "@/lib/utils";

interface IconProps {
  className?: string;
}

/**
 * Refined dual-tone healthcare vector icons strictly aligned with AGAPI's palette:
 * - #173D32 Deep Forest Green crisp strokes
 * - #DCE5DA Soft Sage / #B69A65 Champagne Gold subtle accents
 */
export function NursingCareIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <rect
        x="3.5"
        y="7.5"
        width="21"
        height="15.5"
        rx="3"
        fill="#DCE5DA"
        stroke="#173D32"
        strokeWidth="1.5"
      />
      <path
        d="M10.5 7.5V6C10.5 4.9 11.4 4 12.5 4H15.5C16.6 4 17.5 4.9 17.5 6V7.5"
        stroke="#173D32"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M8.5 15.2H11.5L13 12.2L15.2 18.2L16.7 15.2H19.5"
        stroke="#173D32"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PhysioMobilityIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <circle
        cx="17.5"
        cy="7"
        r="2.75"
        fill="#DCE5DA"
        stroke="#173D32"
        strokeWidth="1.5"
      />
      <path
        d="M7 21C9.4 15.6 13 12.2 18.5 12.2C20.5 12.2 22 12.9 23.2 14"
        stroke="#173D32"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M11.5 22.5L14.5 16.2L18.5 18.8L17.6 23.5"
        stroke="#173D32"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="14.5" cy="16.2" r="2" fill="#B69A65" />
    </svg>
  );
}

export function PathologyKitIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <path
        d="M10.5 4.5H17.5V8L20.5 19.5C21 21.5 19.5 23.5 17.4 23.5H10.6C8.5 23.5 7 21.5 7.5 19.5L10.5 8V4.5Z"
        fill="#DCE5DA"
        stroke="#173D32"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M9.5 4.5H18.5" stroke="#173D32" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M9.5 16H18.5" stroke="#B69A65" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function CompanionshipIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <path
        d="M4.5 9C4.5 6.8 6.3 5 8.5 5H17.5C19.7 5 21.5 6.8 21.5 9V14C21.5 16.2 19.7 18 17.5 18H11.5L7 21.5V18H8.5C6.3 18 4.5 16.2 4.5 14V9Z"
        fill="#DCE5DA"
        stroke="#173D32"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="11.5" r="1.15" fill="#173D32" />
      <circle cx="13" cy="11.5" r="1.15" fill="#173D32" />
      <circle cx="16" cy="11.5" r="1.15" fill="#173D32" />
      <path
        d="M17.5 21C19.8 21 23.5 19.8 23.5 15.8V12.5"
        stroke="#B69A65"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function VerifiedShieldIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <path
        d="M14 3.5L22.5 7V13.2C22.5 18.8 18.8 23.2 14 24.8C9.2 23.2 5.5 18.8 5.5 13.2V7L14 3.5Z"
        fill="#DCE5DA"
        stroke="#173D32"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 14L12.8 16.3L17.8 11.3"
        stroke="#173D32"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FamilyUpdateIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <rect
        x="4.5"
        y="4.5"
        width="19"
        height="19"
        rx="4"
        fill="#DCE5DA"
        stroke="#173D32"
        strokeWidth="1.5"
      />
      <path
        d="M9.5 10.5H18.5M9.5 14.5H15.5M9.5 18.5H13.5"
        stroke="#173D32"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="18" cy="17.5" r="2.25" fill="#B69A65" />
    </svg>
  );
}

export function TransparentRupeeIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <circle
        cx="14"
        cy="14"
        r="10"
        fill="#DCE5DA"
        stroke="#173D32"
        strokeWidth="1.5"
      />
      <path
        d="M10.5 9.5H17.5M10.5 13H17.5M10.5 9.5H13C14.7 9.5 15.6 10.5 15.6 11.8C15.6 13.4 14.5 14.6 12.6 14.6H10.5L16.2 19.5"
        stroke="#173D32"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function KanpurPinIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <path
        d="M14 3.5C9.6 3.5 6 7.1 6 11.5C6 17.5 14 24.5 14 24.5C14 24.5 22 17.5 22 11.5C22 7.1 18.4 3.5 14 3.5Z"
        fill="#DCE5DA"
        stroke="#173D32"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="11.5" r="2.8" fill="#B69A65" />
    </svg>
  );
}
