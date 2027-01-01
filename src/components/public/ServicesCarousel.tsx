"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatINR } from "@/lib/utils";
import type { ServiceDefinition } from "@/types/domain";

const CAROUSEL_DISPLAY_ORDER = [
  "nursing-at-home",
  "elderly-companionship",
  "physiotherapy-at-home",
  "pathology-sample-collection",
] as const;

const CAROUSEL_SHORT_LABELS: Record<string, string> = {
  "nursing-at-home": "Nursing Care",
  "elderly-companionship": "Companionship",
  "physiotherapy-at-home": "Physiotherapy",
  "pathology-sample-collection": "Pathology Collection",
};

export function ServicesCarousel({
  services,
}: {
  services: ServiceDefinition[];
}) {
  const orderedServices = [...services].sort((a, b) => {
    const idxA = CAROUSEL_DISPLAY_ORDER.indexOf(
      a.slug as (typeof CAROUSEL_DISPLAY_ORDER)[number]
    );
    const idxB = CAROUSEL_DISPLAY_ORDER.indexOf(
      b.slug as (typeof CAROUSEL_DISPLAY_ORDER)[number]
    );
    return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
  });

  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = orderedServices.length;

  useEffect(() => {
    if (isPaused || count <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % count);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused, count]);

  function handleNext() {
    setIsPaused(true);
    setActiveIdx((prev) => (prev + 1) % count);
  }

  function handlePrev() {
    setIsPaused(true);
    setActiveIdx((prev) => (prev - 1 + count) % count);
  }

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? null;
    if (endX === null) return;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  }

  if (count === 0) return null;

  return (
    <section
      className="bg-[#FFFFFF] border-b border-[#DDD7CA] py-16"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl space-y-2">
            <div className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A6336]">
              <span className="h-px w-5 bg-[#B69A65]" aria-hidden="true" />
              <span>Our Services</span>
            </div>
            <h2 className="font-heading text-[28px] sm:text-[34px] font-semibold text-[#173D32] leading-[1.2]">
              Trusted Home Care Across Every Stage of Support
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {orderedServices.map((srv, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={srv.slug}
                  type="button"
                  onClick={() => {
                    setIsPaused(true);
                    setActiveIdx(idx);
                  }}
                  className={`rounded-md px-3.5 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                    selected
                      ? "bg-[#173D32] text-[#FFFFFF]"
                      : "border border-[#DDD7CA] bg-[#F5F1E8]/70 text-[#282D2A] hover:bg-[#DCE5DA]/60"
                  }`}
                >
                  {CAROUSEL_SHORT_LABELS[srv.slug] || srv.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        {/* Touch-friendly Moving Carousel Track */}
        <div
          className="relative overflow-hidden rounded-lg border border-[#DDD7CA] bg-[#F5F1E8]/60 agapi-card-shadow"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${activeIdx * 100}%)` }}
          >
            {orderedServices.map((service) => {
              const baseTier = service.indicativeTiers[0];
              return (
                <div
                  key={service.slug}
                  className="w-full shrink-0 grid grid-cols-1 lg:grid-cols-12 items-center"
                >
                  <div className="lg:col-span-6 relative aspect-[4/3] w-full overflow-hidden bg-[#DCE5DA]/40">
                    <Image
                      src={service.imagePath}
                      alt={service.imageAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 600px"
                      className="object-cover"
                    />
                  </div>

                  <div className="lg:col-span-6 p-6 sm:p-10 space-y-5">
                    <div className="space-y-2">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A6336]">
                        {service.categoryLabel}
                      </p>
                      <h3 className="font-heading text-[26px] sm:text-[30px] font-semibold text-[#173D32] leading-snug">
                        {CAROUSEL_SHORT_LABELS[service.slug] || service.name}
                      </h3>
                    </div>

                    <p className="text-[15px] text-[#565E59] leading-[1.65]">
                      {service.shortDescription}
                    </p>

                    {baseTier && (
                      <p className="text-[14px] text-[#282D2A] tabular-nums">
                        <span className="text-[#6E7671]">Starting from </span>
                        <strong className="font-semibold text-[#173D32]">
                          {formatINR(baseTier.pricePaise)}
                        </strong>
                        <span className="text-[#6E7671]">
                          {" "}
                          · {baseTier.durationLabel}
                        </span>
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <Button variant="primary" size="md" asChild>
                        <Link href={`/services/${service.slug}`}>
                          <span>Learn More</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button variant="outline" size="md" asChild>
                        <Link href={`/book?service=${service.slug}`}>
                          Book a Service
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Carousel Footer Controls */}
        <div className="flex items-center justify-between">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#173D32] hover:underline"
          >
            <span>Explore all services &amp; details</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <div className="flex items-center gap-2">
            <span className="text-[12px] text-[#6E7671] tabular-nums mr-1">
              0{activeIdx + 1} / 0{count}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous service"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#DDD7CA] bg-[#FFFFFF] text-[#173D32] hover:bg-[#F5F1E8] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next service"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#DDD7CA] bg-[#FFFFFF] text-[#173D32] hover:bg-[#F5F1E8] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
