import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { ContactForm } from "@/components/public/ContactForm";
import { KanpurPinChecker } from "@/components/public/KanpurPinChecker";
import { BRAND } from "@/config/brand";
import { getLiveServiceAreas } from "@/lib/data/services";
import { publicEnv } from "@/lib/env";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact & Customer Support",
  description:
    "Reach the AGAPI elder-care coordination team in Kanpur for booking questions, cancellations, or family support.",
};

export default async function ContactPage() {
  const liveAreas = await getLiveServiceAreas();
  return (
    <div className="bg-[#ffffff] py-14 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[72px] space-y-12">
        <SectionHeader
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
              <CardContent className="space-y-4 text-[14px] text-[#524b63]">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 mt-1 text-[#ea4c89] shrink-0" />
                  <div>
                    <p className="font-bold text-[#0d0c22]">
                      Initial Launch Region
                    </p>
                    <p>
                      {BRAND.launchCity}, {BRAND.launchState},{" "}
                      {BRAND.launchCountry}
                    </p>
                  </div>
                </div>

                {publicEnv.supportEmail && (
                  <div className="flex items-start gap-3">
                    <Mail className="h-4 w-4 mt-1 text-[#ea4c89] shrink-0" />
                    <div>
                      <p className="font-bold text-[#0d0c22]">Email</p>
                      <a
                        href={`mailto:${publicEnv.supportEmail}`}
                        className="text-[#0d0c22] underline underline-offset-4 hover:text-[#ea4c89]"
                      >
                        {publicEnv.supportEmail}
                      </a>
                    </div>
                  </div>
                )}

                {publicEnv.supportPhone && (
                  <div className="flex items-start gap-3">
                    <Phone className="h-4 w-4 mt-1 text-[#ea4c89] shrink-0" />
                    <div>
                      <p className="font-bold text-[#0d0c22]">Phone Support</p>
                      <a
                        href={`tel:${publicEnv.supportPhone}`}
                        className="text-[#0d0c22] underline underline-offset-4 tabular-nums hover:text-[#ea4c89]"
                      >
                        {publicEnv.supportPhone}
                      </a>
                    </div>
                  </div>
                )}

                {publicEnv.whatsappNumber && (
                  <div className="flex items-start gap-3">
                    <MessageCircle className="h-4 w-4 mt-1 text-[#ea4c89] shrink-0" />
                    <div>
                      <p className="font-bold text-[#0d0c22]">
                        WhatsApp Support
                      </p>
                      <a
                        href={`https://wa.me/${publicEnv.whatsappNumber.replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0d0c22] underline underline-offset-4 hover:text-[#ea4c89]"
                      >
                        Message us on WhatsApp
                      </a>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="bg-[#faf9fb]">
              <CardHeader>
                <CardTitle>Initial Kanpur Neighbourhoods</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {liveAreas.map((area) => (
                  <span
                    key={`${area.localityName}-${area.pinCode}`}
                    className="rounded-full border border-[#e7e7e9] bg-[#ffffff] px-3 py-1 text-[12px] text-[#0d0c22] tabular-nums"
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
