import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Pill buttons strictly following DESIGN.md:
 * - Primary actions are ALWAYS #0d0c22 ink pills (never pink)
 * - Pink #ea4c89 is reserved exclusively for search submit and story careers pill
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d0c22] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[#0d0c22] border border-[#0d0c22] text-[#ffffff] text-[14px] font-bold leading-[14px] hover:bg-[#3a3546] hover:border-[#3a3546]",
        secondary:
          "bg-[#3a3546] border border-[#3a3546] text-[#ffffff] text-[14px] font-semibold leading-[14px] hover:bg-[#0d0c22]",
        outline:
          "bg-[#ffffff] border border-[#e7e7e9] text-[#0d0c22] text-[13px] font-bold leading-[13px] hover:border-[#d8d6d5] hover:bg-[#faf9fb]",
        subtle:
          "bg-[#f3f3f6] border border-transparent text-[#0d0c22] text-[13px] font-semibold leading-[13px] hover:bg-[#ecebf0]",
        ghost:
          "bg-transparent text-[#060318] text-[14px] font-semibold leading-[14px] hover:bg-[#faf9fb]",
        accent:
          "bg-[#ea4c89] border border-[#ea4c89] text-[#ffffff] text-[15px] font-bold leading-[17px] hover:bg-[#d93d79]",
      },
      size: {
        sm: "h-8 px-4 text-[12px] leading-[12px]",
        md: "h-10 px-5 text-[13px] leading-[13px]",
        lg: "h-[49px] px-6 text-[14px] leading-[14px]",
        story: "h-14 px-[50px] text-[15px] leading-[17px]",
        icon: "h-10 w-10",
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
