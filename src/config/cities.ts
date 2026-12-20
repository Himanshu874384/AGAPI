import type { ServiceAreaSeed } from "@/types/domain";
import { KANPUR_INITIAL_AREAS } from "@/config/brand";

export interface OperationalCity {
  id: string;
  city: string;
  state: string;
  country: string;
  status: "active" | "coming_soon";
  statusLabel: string;
  landingHref: string;
  summary: string;
}

/**
 * Scalable registry of cities where AGAPI operates.
 * Add new operational cities here (and in Supabase `service_areas`) to roll out nationwide.
 */
export const OPERATIONAL_CITIES: OperationalCity[] = [
  {
    id: "kanpur",
    city: "Kanpur",
    state: "Uttar Pradesh",
    country: "India",
    status: "active",
    statusLabel: "Currently Serving",
    landingHref: "/elder-care/kanpur",
    summary:
      "Home nursing, physiotherapy, authorized partner pathology collection, and elderly companionship across active Kanpur PIN codes.",
  },
];

export const COMMON_INDIAN_EXPANSION_CITIES = [
  "Delhi NCR",
  "Lucknow",
  "Bengaluru",
  "Mumbai",
  "Pune",
  "Hyderabad",
  "Jaipur",
  "Noida",
  "Gurugram",
  "Kolkata",
  "Ahmedabad",
  "Chennai",
] as const;

export interface AvailabilityResult {
  available: boolean;
  matchedCity?: OperationalCity;
  matchedAreas?: ServiceAreaSeed[];
  query: string;
}

/**
 * Evaluates a user-entered city name or 6-digit PIN code against active cities & live Supabase areas.
 */
export function evaluateServiceAvailability(
  rawInput: string,
  liveAreas: ServiceAreaSeed[] = KANPUR_INITIAL_AREAS
): AvailabilityResult {
  const query = rawInput.trim();
  const normalized = query.toLowerCase();

  if (!query) {
    return { available: false, query };
  }

  // Check 6-digit PIN code match against active areas
  if (/^\d{6}$/.test(query)) {
    const matchedAreas = liveAreas.filter(
      (a) => a.pinCode === query && a.isActive
    );
    if (matchedAreas.length > 0) {
      const cityMatch =
        OPERATIONAL_CITIES.find(
          (c) =>
            c.status === "active" &&
            c.city.toLowerCase() === matchedAreas[0].city.toLowerCase()
        ) ?? OPERATIONAL_CITIES[0];

      return {
        available: true,
        matchedCity: cityMatch,
        matchedAreas,
        query,
      };
    }
    return { available: false, query };
  }

  // Check city / locality name match against active cities and active locality names
  const activeCity = OPERATIONAL_CITIES.find(
    (c) =>
      c.status === "active" &&
      (normalized === c.city.toLowerCase() ||
        normalized.includes(c.city.toLowerCase()))
  );

  if (activeCity) {
    return {
      available: true,
      matchedCity: activeCity,
      matchedAreas: liveAreas.filter(
        (a) => a.city.toLowerCase() === activeCity.city.toLowerCase() && a.isActive
      ),
      query,
    };
  }

  const localityMatches = liveAreas.filter(
    (a) =>
      a.isActive &&
      a.localityName.toLowerCase().includes(normalized)
  );
  if (localityMatches.length > 0) {
    return {
      available: true,
      matchedCity: OPERATIONAL_CITIES[0],
      matchedAreas: localityMatches,
      query,
    };
  }

  return { available: false, query };
}
