import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type = "text", ...props }, ref) => {
  return (
    <input
      type={type}
      ref={ref}
      className={cn(
        "flex h-11 w-full rounded-[8px] border border-[#dbdade] bg-[#ffffff] px-3.5 py-2 text-[14px] text-[#060318] placeholder:text-[#6e6d7a] transition-colors focus-visible:border-[#0d0c22] focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-[#f3f3f6] disabled:text-[#6e6d7a]",
        className
      )}
      {...props}
    />
  );
});
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={cn(
        "flex min-h-[104px] w-full rounded-[8px] border border-[#dbdade] bg-[#ffffff] px-3.5 py-2.5 text-[14px] text-[#060318] placeholder:text-[#6e6d7a] transition-colors focus-visible:border-[#0d0c22] focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-[#f3f3f6]",
        className
      )}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export function FieldLabel({
  className,
  children,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn(
        "block text-[12px] font-bold leading-[12px] text-[#0d0c22] mb-2",
        className
      )}
      {...props}
    >
      {children}
    </label>
  );
}
