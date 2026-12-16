import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  as = "h2",
  className,
}: SectionHeaderProps) {
  const Heading = as;
  return (
    <div
      className={cn(
        "max-w-2xl space-y-2.5",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em]",
            light ? "text-[#B69A65]" : "text-[#7A6336]",
            align === "center" && "justify-center"
          )}
        >
          <span className="h-px w-5 bg-[#B69A65]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <Heading
        className={cn(
          as === "h1"
            ? "font-heading text-[32px] sm:text-[40px] font-semibold leading-[1.15] tracking-tight"
            : "font-heading text-[28px] sm:text-[34px] font-semibold leading-[1.2] tracking-tight",
          light ? "text-[#FFFFFF]" : "text-[#173D32]"
        )}
      >
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            "text-[15px] sm:text-[16px] leading-[1.6]",
            light ? "text-[#DCE5DA]" : "text-[#565E59]"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
