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
        "flex h-11 w-full rounded-md border border-[#C9C1B2] bg-[#FFFFFF] px-3.5 py-2 text-[14px] text-[#282D2A] placeholder:text-[#6E7671] transition-colors focus-visible:border-[#173D32] focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-[#F5F1E8] disabled:text-[#6E7671]",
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
        "flex min-h-[104px] w-full rounded-md border border-[#C9C1B2] bg-[#FFFFFF] px-3.5 py-2.5 text-[14px] text-[#282D2A] placeholder:text-[#6E7671] transition-colors focus-visible:border-[#173D32] focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-[#F5F1E8]",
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
        "block text-[13px] font-medium text-[#282D2A] mb-1.5",
        className
      )}
      {...props}
    >
      {children}
    </label>
  );
}
