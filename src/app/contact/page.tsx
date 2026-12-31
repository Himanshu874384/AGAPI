import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { ContactForm } from "@/components/public/ContactForm";
import { ServiceAvailabilitySection } from "@/components/public/ServiceAvailabilitySection";
import { BRAND } from "@/config/brand";
import { getLiveServiceAreas } from "@/lib/data/services";
import { publicEnv } from "@/lib/env";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact AGAPI Elder Care | +91 87438 42271",
  absoluteTitle: "Contact AGAPI Elder Care | India Platform (+91 87438 42271)",
  description:
    "Contact AGAPI's elder-care team by phone (+91 87438 42271), WhatsApp, or online inquiry for booking support, city availability, and family assistance.",
  path: "/contact",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const [{ plan }, liveAreas] = await Promise.all([
    searchParams,
    getLiveServiceAreas(),
  ]);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ]);

  return (
    <div className="bg-[#F5F1E8] pt-14 sm:pt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12 pb-14">
        <SectionHeader
          as="h1"
          eyebrow="Customer Support"
          title="We Are Here to Help Your Family"
          description="Have a question about AGAPI services, an upcoming booking, or bringing elder care to your city? Send us a message."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <CardHeader>
              <CardTitle>Send a Support or Care Inquiry</CardTitle>
            </CardHeader>
            <CardContent>
              <ContactForm initialPlan={plan} />
            </CardContent>
          </Card>

          <div className="lg:col-span-5 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Direct Channels</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-[14px] text-[#565E59]">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 mt-1 text-[#173D32] shrink-0" />
                  <div>
                    <p className="font-semibold text-[#282D2A]">
                      Platform Scope &amp; Operations
                    </p>
                    <p>
                      Agapi — Brand Presence: Across India | Currently Serving:{" "}
                      {BRAND.launchCity}, {BRAND.launchState},{" "}
                      {BRAND.launchCountry}
                    </p>
                  </div>
                </div>

                {publicEnv.supportEmail && (
                  <div className="flex items-start gap-3">
                    <Mail className="h-4 w-4 mt-1 text-[#173D32] shrink-0" />
                    <div>
                      <p className="font-semibold text-[#282D2A]">Email</p>
                      <a
                        href={`mailto:${publicEnv.supportEmail}`}
                        className="text-[#173D32] underline underline-offset-4 hover:text-[#102E26]"
                      >
                        {publicEnv.supportEmail}
                      </a>
                    </div>
                  </div>
                )}

                {publicEnv.supportPhone && (
                  <div className="flex items-start gap-3">
                    <Phone className="h-4 w-4 mt-1 text-[#173D32] shrink-0" />
                    <div>
                      <p className="font-semibold text-[#282D2A]">
                        Phone Support
                      </p>
                      <a
                        href={`tel:${publicEnv.supportPhone.replace(/[^\d+]/g, "")}`}
                        className="text-[#173D32] underline underline-offset-4 tabular-nums hover:text-[#102E26]"
                      >
                        {publicEnv.supportPhone}
                      </a>
                    </div>
                  </div>
                )}

                {publicEnv.whatsappNumber && (
                  <div className="flex items-start gap-3">
                    <MessageCircle className="h-4 w-4 mt-1 text-[#173D32] shrink-0" />
                    <div>
                      <p className="font-semibold text-[#282D2A]">
                        WhatsApp Support
                      </p>
                      <a
                        href={`https://wa.me/${publicEnv.whatsappNumber.replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#173D32] underline underline-offset-4 hover:text-[#102E26]"
                      >
                        Message us on WhatsApp
                      </a>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="bg-[#DCE5DA]/50 border-[#C6D3C3]">
              <CardHeader>
                <CardTitle>Active Kanpur Neighbourhoods</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {liveAreas.map((area) => (
                  <span
                    key={`${area.localityName}-${area.pinCode}`}
                    className="rounded border border-[#C6D3C3] bg-[#FFFFFF] px-2.5 py-1 text-[12px] text-[#282D2A] tabular-nums"
                  >
                    {area.localityName} ({area.pinCode})
                  </span>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

      </div>

      <ServiceAvailabilitySection areas={liveAreas} />
    </div>
  );
}
