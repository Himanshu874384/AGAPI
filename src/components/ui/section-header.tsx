import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  expanded?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  expanded = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-2xl space-y-3",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "inline-flex items-center gap-2 rounded-full bg-[#faf9fb] border border-[#e7e7e9] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.5px] text-[#3a3546]",
            align === "center" && "mx-auto"
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#ea4c89]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={cn(
          expanded
            ? "font-story-expanded text-[36px] sm:text-[48px] font-semibold leading-[1.2] text-[#000000]"
            : "text-[24px] sm:text-[32px] font-bold leading-[1.2] text-[#0d0c22]"
        )}
      >
        {title}
      </h2>
      {description && (
        <p className="text-[16px] text-[#524b63] leading-[22px]">{description}</p>
      )}
    </div>
  );
}
