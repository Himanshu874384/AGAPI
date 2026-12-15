import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Compact 4px-radius 9px uppercase badges modeled directly on DESIGN.md PRO / PRO+ specs,
 * plus quiet pill variants for status metadata.
 */
const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-[4px] px-[5px] h-5 text-[9px] font-extrabold uppercase leading-[20px] tracking-[0.02em]",
  {
    variants: {
      variant: {
        forest: "bg-[#ecebf0] text-[#524b63]",
        sage: "bg-[#ecebf0] text-[#524b63]",
        gold: "bg-[#fcf3fb] text-[#3a3546] border border-[#e7e7e9]",
        success: "bg-[#3a3546] text-[#ffffff]",
        warning: "bg-[#fdedf3] text-[#ea4c89]",
        error: "bg-[#fdedf3] text-[#0d0c22] border border-[#f9ccdd]",
        info: "bg-[#faf9fb] text-[#524b63] border border-[#d8d6d5]",
        pro: "bg-[#ecebf0] text-[#524b63]",
        "pro-plus": "bg-[#3a3546] text-[#ffffff]",
      },
    },
    defaultVariants: {
      variant: "pro",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
