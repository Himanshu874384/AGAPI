import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface AgapiLogoProps {
  size?: "sm" | "md" | "lg";
  href?: string;
  className?: string;
}

const SIZE_CLASSES = {
  sm: "h-8 w-[98px]",
  md: "h-9 w-[112px]",
  lg: "h-12 w-[144px]",
} as const;

/**
 * Official AGAPI logo rendered cleanly on the white #ffffff gallery canvas.
 */
export function AgapiLogo({
  size = "md",
  href = "/",
  className,
}: AgapiLogoProps) {
  const image = (
    <div
      className={cn(
        "relative shrink-0 transition-opacity hover:opacity-85",
        SIZE_CLASSES[size],
        className
      )}
    >
      <Image
        src="/images/agapi-logo.png"
        alt="AGAPI — Love Deserves Better Care."
        fill
        priority
        sizes="(max-width: 768px) 112px, 144px"
        className="object-contain object-left"
      />
    </div>
  );

  if (!href) return image;

  return (
    <Link
      href={href}
      aria-label="AGAPI Home"
      className="inline-flex items-center focus-visible:rounded-full"
    >
      {image}
    </Link>
  );
}
