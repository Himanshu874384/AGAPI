import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded px-2.5 py-0.5 text-[11px] font-medium tracking-wide",
  {
    variants: {
      variant: {
        forest: "bg-[#173D32] text-[#FFFFFF]",
        sage: "bg-[#DCE5DA] text-[#173D32]",
        gold: "bg-[#F3EBDC] text-[#6E5629] border border-[#B69A65]/40",
        success: "bg-[#DCE5DA] text-[#173D32]",
        warning: "bg-[#F3EBDC] text-[#6E5629]",
        error: "bg-[#F9EAEA] text-[#8B2E2A] border border-[#E4BABA]",
        info: "bg-[#FFFFFF] text-[#282D2A] border border-[#DDD7CA]",
        pro: "bg-[#DCE5DA] text-[#173D32]",
        "pro-plus": "bg-[#173D32] text-[#FFFFFF]",
      },
    },
    defaultVariants: {
      variant: "sage",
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
