import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import type { ServiceDefinition } from "@/types/domain";
import { formatINR } from "@/lib/utils";

const BADGE_LABELS = {
  clinical_nursing: { text: "CLINICAL", variant: "pro-plus" as const },
  rehabilitation: { text: "REHAB", variant: "pro" as const },
  diagnostic_logistics: { text: "PARTNER LAB", variant: "pro" as const },
  non_clinical_companionship: { text: "COMPANION", variant: "pro-plus" as const },
} as const;

/**
 * DESIGN.md service-card:
 * 4:3 borderless thumbnail on #ecebf0 placeholder with 8px radius,
 * 16px bold title, single-line metadata row + INR price & Book action.
 */
export function ServiceCard({ service }: { service: ServiceDefinition }) {
  const baseTier = service.indicativeTiers[0];
  const badge = BADGE_LABELS[service.categoryType];

  return (
    <article className="group flex flex-col justify-between space-y-3">
      <div className="space-y-3">
        <Link
          href={`/services/${service.slug}`}
          className="block relative aspect-[437/328] w-full overflow-hidden rounded-[8px] bg-[#ecebf0]"
        >
          <Image
            src={service.imagePath}
            alt={service.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 437px"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </Link>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <Link
              href={`/services/${service.slug}`}
              className="text-[16px] font-bold leading-[17px] text-[#0d0c22] hover:text-[#ea4c89] transition-colors"
            >
              {service.name}
            </Link>
            <Badge variant={badge.variant}>{badge.text}</Badge>
          </div>

          <p className="text-[14px] text-[#524b63] leading-[20px] line-clamp-2">
            {service.shortDescription}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 pt-1">
        <span className="text-[13px] font-semibold text-[#0d0c22] tabular-nums">
          {baseTier ? (
            <>
              From {formatINR(baseTier.pricePaise)}{" "}
              <span className="font-normal text-[#98959f]">
                · {baseTier.durationLabel}
              </span>
            </>
          ) : (
            <span className="font-normal text-[#98959f]">
              Pricing confirmed on review
            </span>
          )}
        </span>

        <div className="flex items-center gap-2">
          <Link
            href={`/services/${service.slug}`}
            className="text-[12px] font-semibold text-[#524b63] hover:text-[#0d0c22]"
          >
            Details
          </Link>
          <Link
            href={`/book?service=${service.slug}`}
            className="inline-flex h-8 items-center rounded-full bg-[#0d0c22] px-4 text-[12px] font-bold text-[#ffffff] hover:bg-[#3a3546] transition-colors"
          >
            Book Now
          </Link>
        </div>
      </div>
    </article>
  );
}
