import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Refined rectangular/soft-corner button system (6px radius, consistent heights).
 * Primary: Deep Forest Green (#173D32) + White text, hover Dark Evergreen (#102E26).
 * Secondary/Outline: Warm Ivory or Transparent with Deep Forest border & text.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173D32] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[#173D32] border border-[#173D32] text-[#FFFFFF] hover:bg-[#102E26] hover:border-[#102E26]",
        secondary:
          "bg-[#F5F1E8] border border-[#173D32] text-[#173D32] hover:bg-[#DCE5DA]",
        outline:
          "bg-transparent border border-[#173D32] text-[#173D32] hover:bg-[#DCE5DA]/60",
        subtle:
          "bg-[#FFFFFF] border border-[#DDD7CA] text-[#282D2A] hover:bg-[#F5F1E8]",
        ghost: "bg-transparent text-[#173D32] hover:bg-[#DCE5DA]/50",
        accent:
          "bg-[#B69A65] border border-[#B69A65] text-[#102E26] font-semibold hover:bg-[#A58954]",
      },
      size: {
        sm: "h-9 px-3.5 text-[13px]",
        md: "h-10 px-4 text-[14px]",
        lg: "h-11 px-6 text-[14px]",
        story: "h-12 px-7 text-[15px]",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
