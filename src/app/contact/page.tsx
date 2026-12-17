import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { ContactForm } from "@/components/public/ContactForm";
import { KanpurPinChecker } from "@/components/public/KanpurPinChecker";
import { BRAND } from "@/config/brand";
import { getLiveServiceAreas } from "@/lib/data/services";
import { publicEnv } from "@/lib/env";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact AGAPI Elder Care in Kanpur — Call or WhatsApp",
  absoluteTitle: "Contact AGAPI Elder Care in Kanpur | +91 87438 42271",
  description:
    "Contact AGAPI's Kanpur elder-care coordination team by phone (+91 87438 42271), WhatsApp, or online inquiry for home nursing and senior support.",
  path: "/contact",
});

export default async function ContactPage() {
  const liveAreas = await getLiveServiceAreas();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <div className="bg-[#F5F1E8] py-14 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          as="h1"
          eyebrow="Customer Support"
          title="We Are Here to Help Your Family"
          description="Have a question about services for your parents in Kanpur, an upcoming booking, or care coordination? Send us a message."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <CardHeader>
              <CardTitle>Send a Support or Care Inquiry</CardTitle>
            </CardHeader>
            <CardContent>
              <ContactForm />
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
                      Business &amp; Service Area
                    </p>
                    <p>
                      Agapi — {BRAND.launchCity}, {BRAND.launchState},{" "}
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

        <KanpurPinChecker areas={liveAreas} />
      </div>
    </div>
  );
}
