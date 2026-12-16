import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { ServiceDefinition } from "@/types/domain";
import { formatINR } from "@/lib/utils";

/**
 * Consistent editorial healthcare card with authentic Indian home photography,
 * fixed 4:3 image ratio, clean Manrope/Inter hierarchy, and subtle hover state.
 */
export function ServiceCard({ service }: { service: ServiceDefinition }) {
  const baseTier = service.indicativeTiers[0];

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-lg border border-[#DDD7CA] bg-[#FFFFFF] agapi-card-shadow transition-all duration-200 hover:border-[#173D32]/40">
      <div>
        <Link
          href={`/services/${service.slug}`}
          className="block relative aspect-[4/3] w-full overflow-hidden bg-[#DCE5DA]/40"
        >
          <Image
            src={service.imagePath}
            alt={service.imageAlt}
            fill
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </Link>

        <div className="p-5 sm:p-6 space-y-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A6336]">
            {service.categoryLabel}
          </p>
          <Link
            href={`/services/${service.slug}`}
            className="block font-heading text-[20px] font-semibold text-[#173D32] group-hover:text-[#102E26] leading-snug"
          >
            {service.name}
          </Link>
          <p className="text-[14px] text-[#565E59] leading-[1.6] line-clamp-3">
            {service.shortDescription}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[#E8E3D9] bg-[#F5F1E8]/45 px-5 sm:px-6 py-3.5">
        <div className="text-[13px] tabular-nums">
          {baseTier ? (
            <>
              <span className="text-[#6E7671]">From </span>
              <span className="font-semibold text-[#173D32]">
                {formatINR(baseTier.pricePaise)}
              </span>
              <span className="text-[#6E7671]"> · {baseTier.durationLabel}</span>
            </>
          ) : (
            <span className="text-[#6E7671]">Pricing confirmed on review</span>
          )}
        </div>

        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center gap-1 text-[13px] font-medium text-[#173D32] hover:text-[#102E26] shrink-0"
        >
          <span>Learn more</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}

/**
 * Matching 5th editorial card for Family Care Coordination so all 5 core pillars
 * share uniform proportions, photography, and typography.
 */
export function FamilyCareCard() {
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-lg border border-[#DDD7CA] bg-[#FFFFFF] agapi-card-shadow transition-all duration-200 hover:border-[#173D32]/40">
      <div>
        <Link
          href="/family-care"
          className="block relative aspect-[4/3] w-full overflow-hidden bg-[#DCE5DA]/40"
        >
          <Image
            src="/images/hero-family-care.jpg"
            alt="Elderly Indian couple smiling with family caregiver in a sunlit home living room"
            fill
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </Link>

        <div className="p-5 sm:p-6 space-y-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A6336]">
            Remote &amp; Multi-Parent Coordination
          </p>
          <Link
            href="/family-care"
            className="block font-heading text-[20px] font-semibold text-[#173D32] group-hover:text-[#102E26] leading-snug"
          >
            Family Care
          </Link>
          <p className="text-[14px] text-[#565E59] leading-[1.6] line-clamp-3">
            Manage separate profiles for both parents, emergency contacts, and
            structured post-visit updates from anywhere in India or abroad.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[#E8E3D9] bg-[#F5F1E8]/45 px-5 sm:px-6 py-3.5">
        <span className="text-[13px] text-[#6E7671]">
          Included with your account
        </span>

        <Link
          href="/family-care"
          className="inline-flex items-center gap-1 text-[13px] font-medium text-[#173D32] hover:text-[#102E26] shrink-0"
        >
          <span>Explore Family Care</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
