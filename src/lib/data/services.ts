import { CORE_SERVICES } from "@/config/services";
import { KANPUR_INITIAL_AREAS } from "@/config/brand";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { ServiceAreaSeed, ServiceDefinition } from "@/types/domain";

function formatDurationLabel(minutes: number): string {
  if (minutes >= 60 && minutes % 60 === 0) {
    const hrs = minutes / 60;
    return hrs === 1 ? "60 mins" : `${hrs} Hours`;
  }
  return `${minutes} mins`;
}

/**
 * Loads the 4 canonical services merged with LIVE pricing tiers from Supabase `service_pricing`.
 * Falls back to static indicative tiers only if Supabase cannot be queried.
 */
export async function getLiveServicesWithPricing(): Promise<ServiceDefinition[]> {
  try {
    const supabase = await createSupabaseServerClient();
    const [{ data: dbServices }, { data: dbPricing }] = await Promise.all([
      supabase
        .from("services")
        .select("id, slug, name, short_description, scope_disclaimer, is_active")
        .eq("is_active", true),
      supabase
        .from("service_pricing")
        .select("id, service_id, tier_name, duration_minutes, price_paise, is_indicative, is_active")
        .eq("is_active", true)
        .order("price_paise", { ascending: true }),
    ]);

    if (!dbServices || dbServices.length === 0) {
      return CORE_SERVICES;
    }

    const dbBySlug = new Map(dbServices.map((s) => [s.slug, s]));

    return CORE_SERVICES.map((base) => {
      const dbSvc = dbBySlug.get(base.slug);
      if (!dbSvc) return base;

      const liveTiers = (dbPricing ?? [])
        .filter((p) => p.service_id === dbSvc.id)
        .map((p) => ({
          tierName: p.tier_name,
          durationLabel: formatDurationLabel(p.duration_minutes),
          pricePaise: p.price_paise,
          note: p.is_indicative
            ? "Indicative Kanpur launch pricing — confirmed upon review"
            : "Current Kanpur pricing",
        }));

      return {
        ...base,
        name: dbSvc.name || base.name,
        shortDescription: dbSvc.short_description || base.shortDescription,
        scopeDisclaimer: dbSvc.scope_disclaimer || base.scopeDisclaimer,
        indicativeTiers: liveTiers,
      };
    });
  } catch {
    return CORE_SERVICES;
  }
}

export async function getLiveServiceBySlug(
  slug: string
): Promise<ServiceDefinition | undefined> {
  const all = await getLiveServicesWithPricing();
  return all.find((s) => s.slug === slug);
}

/**
 * Loads live active service areas from Supabase `service_areas` so Admin changes
 * reflect immediately across PIN checkers and footer/contact pages.
 */
export async function getLiveServiceAreas(): Promise<ServiceAreaSeed[]> {
  try {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase
      .from("service_areas")
      .select("city, state, locality_name, pin_code, is_active")
      .eq("is_active", true)
      .order("pin_code", { ascending: true });

    if (!data || data.length === 0) {
      return KANPUR_INITIAL_AREAS;
    }

    return data.map((row) => ({
      city: row.city,
      state: row.state,
      localityName: row.locality_name,
      pinCode: row.pin_code,
      isActive: row.is_active,
    }));
  } catch {
    return KANPUR_INITIAL_AREAS;
  }
}
