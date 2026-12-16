"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { FamilyCareCard, ServiceCard } from "@/components/public/ServiceCard";
import { CORE_SERVICES } from "@/config/services";
import type { ServiceCategoryType, ServiceDefinition } from "@/types/domain";

const CATEGORY_TABS: { value: "all" | ServiceCategoryType; label: string }[] = [
  { value: "all", label: "All Services" },
  { value: "clinical_nursing", label: "Nursing" },
  { value: "rehabilitation", label: "Physiotherapy" },
  { value: "diagnostic_logistics", label: "Pathology" },
  { value: "non_clinical_companionship", label: "Companionship" },
];

export function ServicesCatalogClient({
  initialQuery = "",
  services = CORE_SERVICES,
}: {
  initialQuery?: string;
  services?: ServiceDefinition[];
}) {
  const [category, setCategory] = useState<"all" | ServiceCategoryType>("all");
  const [query, setQuery] = useState(initialQuery);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((srv) => {
      if (category !== "all" && srv.categoryType !== category) return false;
      if (q) {
        const hit =
          srv.name.toLowerCase().includes(q) ||
          srv.shortDescription.toLowerCase().includes(q) ||
          srv.offerings.some((o) => o.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });
  }, [category, query, services]);

  return (
    <div className="space-y-8">
      {/* Clean Filter Bar */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-[#DDD7CA] pb-5">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORY_TABS.map((tab) => {
            const active = category === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setCategory(tab.value)}
                className={`rounded-md px-3.5 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#173D32] text-[#FFFFFF]"
                    : "bg-[#FFFFFF] border border-[#DDD7CA] text-[#282D2A] hover:bg-[#DCE5DA]/50"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex h-10 w-full md:w-72 items-center rounded-md border border-[#C9C1B2] bg-[#FFFFFF] px-3 focus-within:border-[#173D32]">
          <Search className="h-4 w-4 text-[#6E7671] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter services or needs..."
            aria-label="Filter AGAPI services"
            className="w-full bg-transparent px-2.5 text-[13px] text-[#282D2A] placeholder:text-[#6E7671] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-[12px] font-medium text-[#173D32] hover:underline cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-[#DDD7CA] bg-[#FFFFFF] p-8 text-center text-[14px] text-[#565E59]">
          No services match &ldquo;{query}&rdquo;. Clear the search filter to
          view all services.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
          {category === "all" && !query.trim() && <FamilyCareCard />}
        </div>
      )}
    </div>
  );
}
