import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface AgapiLogoProps {
  variant?: "light-bg" | "dark-bg";
  size?: "sm" | "md" | "lg";
  href?: string;
  className?: string;
}

const SIZE_CLASSES = {
  sm: "h-9 w-[108px]",
  md: "h-10 w-[124px]",
  lg: "h-12 w-[150px]",
} as const;

export function AgapiLogo({
  variant = "light-bg",
  size = "md",
  href = "/",
  className,
}: AgapiLogoProps) {
  const image = (
    <div
      className={cn(
        "relative shrink-0 transition-opacity hover:opacity-90",
        variant === "dark-bg" &&
          "inline-block rounded-md bg-[#F5F1E8] px-3 py-1.5 border border-[#B69A65]/40",
        className
      )}
    >
      <div className={cn("relative", SIZE_CLASSES[size])}>
        <Image
          src="/images/agapi-logo.png"
          alt="AGAPI — Love Deserves Better Care"
          fill
          priority
          sizes="(max-width: 768px) 124px, 150px"
          className="object-contain object-left"
        />
      </div>
    </div>
  );

  if (!href) return image;

  return (
    <Link
      href={href}
      aria-label="AGAPI Home"
      className="inline-flex items-center focus-visible:rounded-md"
    >
      {image}
    </Link>
  );
}
