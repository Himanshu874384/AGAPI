"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, Zap } from "lucide-react";
import { ServiceCard } from "@/components/public/ServiceCard";
import { CORE_SERVICES } from "@/config/services";
import type { ServiceCategoryType, ServiceDefinition } from "@/types/domain";

const OUTLINE_CHIPS = [
  "nursing",
  "physiotherapy",
  "sample collection",
  "companionship",
  "post-surgery",
];

export function ServicesCatalogClient({
  initialQuery = "",
  services = CORE_SERVICES,
}: {
  initialQuery?: string;
  services?: ServiceDefinition[];
}) {
  const [category, setCategory] = useState<"all" | ServiceCategoryType>("all");
  const [chipQuery, setChipQuery] = useState(initialQuery);
  const [homeVisitOnly, setHomeVisitOnly] = useState(true);

  const filtered = useMemo(() => {
    const q = chipQuery.trim().toLowerCase();
    return services.filter((srv) => {
      if (category !== "all" && srv.categoryType !== category) return false;
      if (q) {
        const hit =
          srv.name.toLowerCase().includes(q) ||
          srv.shortDescription.toLowerCase().includes(q) ||
          srv.offerings.some((o) => o.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return homeVisitOnly || true;
    });
  }, [category, chipQuery, homeVisitOnly, services]);

  return (
    <div className="space-y-8">
      {/* DESIGN.md Services Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e7e7e9] pb-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setChipQuery("");
            }}
            aria-label="Reset filter options"
            title="Reset filters"
            className="inline-flex h-[35px] w-[35px] items-center justify-center rounded-full border border-[#dbdade] bg-[#ffffff] text-[#0d0c22] shadow-level-1 hover:bg-[#faf9fb] cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>

          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as "all" | ServiceCategoryType)
            }
            aria-label="Filter by category"
            className="h-[35px] rounded-[8px] border border-[#dbdade] bg-[#ffffff] px-3.5 text-[12px] font-medium leading-[12px] text-[#0d0c22] shadow-level-1 focus:outline-none cursor-pointer"
          >
            <option value="all">All Categories</option>
            <option value="clinical_nursing">Nursing at Home</option>
            <option value="rehabilitation">Physiotherapy at Home</option>
            <option value="diagnostic_logistics">Pathology Collection</option>
            <option value="non_clinical_companionship">Companionship</option>
          </select>

          <div className="hidden sm:flex flex-wrap items-center gap-2 pl-2">
            {OUTLINE_CHIPS.map((chip) => {
              const active = chipQuery.toLowerCase() === chip;
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setChipQuery(active ? "" : chip)}
                  className={`inline-flex h-[33px] items-center rounded-full border px-3 text-[12px] leading-[15px] transition-colors cursor-pointer ${
                    active
                      ? "border-[#0d0c22] bg-[#0d0c22] text-[#ffffff]"
                      : "border-[#d8d6d5] bg-transparent text-[#060318] hover:border-[#0d0c22]"
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </div>
        </div>

        {/* Toggle Switch (32x18 #9e9ea7 track) */}
        <label className="inline-flex items-center gap-2 text-[12px] text-[#060318] cursor-pointer select-none">
          <button
            type="button"
            role="switch"
            aria-checked={homeVisitOnly}
            onClick={() => setHomeVisitOnly((p) => !p)}
            className={`relative inline-flex h-[18px] w-[32px] items-center rounded-full transition-colors cursor-pointer ${
              homeVisitOnly ? "bg-[#0d0c22]" : "bg-[#9e9ea7]"
            }`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-[#ffffff] transition-transform ${
                homeVisitOnly ? "translate-x-4" : "translate-x-0.5"
              }`}
            />
          </button>
          <Zap className="h-3.5 w-3.5 text-[#ea4c89]" />
          <span>Kanpur Home Visits</span>
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[12px] border border-[#e7e7e9] bg-[#faf9fb] p-8 text-center text-[14px] text-[#524b63]">
          No services match &ldquo;{chipQuery}&rdquo;. Click the filter icon to
          reset.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      )}
    </div>
  );
}
