import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/section-header";
import { BookingWizard } from "@/components/booking/BookingWizard";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSessionContext } from "@/lib/auth/session";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Book a Service",
  description:
    "Request home nursing, physiotherapy, partner pathology sample collection, or elderly companionship in Kanpur.",
  path: "/book",
  noIndex: true,
});

export default async function BookServicePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service: initialServiceSlug } = await searchParams;
  const supabase = await createSupabaseServerClient();
  const session = await getSessionContext();

  const [{ data: services }, { data: pricing }, { data: serviceAreas }] =
    await Promise.all([
      supabase
        .from("services")
        .select(
          "id, slug, name, category_type, short_description, scope_disclaimer, requires_prescription_optional, display_order"
        )
        .eq("is_active", true)
        .order("display_order", { ascending: true }),
      supabase
        .from("service_pricing")
        .select("id, service_id, tier_name, duration_minutes, price_paise, is_indicative")
        .eq("is_active", true)
        .order("price_paise", { ascending: true }),
      supabase
        .from("service_areas")
        .select("id, locality_name, pin_code")
        .eq("is_active", true)
        .order("pin_code", { ascending: true }),
    ]);

  let elders: {
    id: string;
    full_name: string;
    age: number;
    relationship_to_customer: string;
    emergency_contact_name: string;
    emergency_contact_phone: string;
  }[] = [];

  let addresses: {
    id: string;
    label: string;
    address_line_1: string;
    city: string;
    pin_code: string;
  }[] = [];

  if (session?.customerProfileId) {
    const [{ data: elderRows }, { data: addrRows }] = await Promise.all([
      supabase
        .from("elderly_profiles")
        .select(
          "id, full_name, age, relationship_to_customer, emergency_contact_name, emergency_contact_phone"
        )
        .eq("customer_id", session.customerProfileId)
        .order("created_at", { ascending: false }),
      supabase
        .from("addresses")
        .select("id, label, address_line_1, city, pin_code")
        .eq("customer_id", session.customerProfileId)
        .order("created_at", { ascending: false }),
    ]);
    elders = elderRows ?? [];
    addresses = addrRows ?? [];
  }

  const formattedServices = (services ?? []).map((srv) => ({
    ...srv,
    pricing: (pricing ?? []).filter((p) => p.service_id === srv.id),
  }));

  return (
    <div className="bg-[#F5F1E8] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          as="h1"
          eyebrow="Care Coordination"
          title="Book Elder Care Services"
          description="First verify your parent's city or PIN code. Where operations are live (currently Kanpur, UP), you can submit a request and our team confirms manually before assigning a verified care professional."
        />

        <BookingWizard
          services={formattedServices}
          serviceAreas={serviceAreas ?? []}
          initialServiceSlug={initialServiceSlug}
          isAuthenticated={Boolean(session)}
          authUserId={session?.authUserId}
          initialElders={elders}
          initialAddresses={addresses}
        />
      </div>
    </div>
  );
}
