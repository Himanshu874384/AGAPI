import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { AgapiLogo } from "@/components/brand/AgapiLogo";
import { BRAND } from "@/config/brand";
import { OPERATIONAL_CITIES } from "@/config/cities";
import { FOOTER_LINKS } from "@/config/navigation";
import { publicEnv } from "@/lib/env";

export function Footer() {
  const activeCityNames = OPERATIONAL_CITIES.filter((c) => c.status === "active")
    .map((c) => `${c.city}, ${c.state}`)
    .join(" · ");

  return (
    <footer className="bg-[#102E26] text-[#F5F1E8] border-t border-[#B69A65]/30">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <AgapiLogo variant="dark-bg" size="md" />
            <p className="text-[13px] font-medium tracking-wide text-[#B69A65]">
              {BRAND.tagline}
            </p>
            <p className="text-[14px] text-[#DCE5DA] leading-relaxed max-w-sm">
              AGAPI is building a trusted elder-care platform for families
              across India. Currently serving {activeCityNames}.
            </p>
            <div className="flex items-start gap-2 text-[12px] text-[#DCE5DA]/85 pt-1">
              <MapPin className="h-4 w-4 text-[#B69A65] shrink-0 mt-0.5" />
              <span>
                Agapi · Brand Presence: India | Currently Serving:{" "}
                <Link
                  href="/elder-care/kanpur"
                  className="underline hover:text-[#FFFFFF]"
                >
                  Kanpur, Uttar Pradesh
                </Link>
              </span>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#B69A65]">
              Services &amp; Care Guides
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#DCE5DA]">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Families */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#B69A65]">
              For Families
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#DCE5DA]">
              {FOOTER_LINKS.families.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company, Legal & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#B69A65]">
              Company &amp; Support
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#DCE5DA]">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="space-y-2 pt-3 border-t border-[#F5F1E8]/15 text-[13px] text-[#DCE5DA]">
              {publicEnv.supportEmail && (
                <a
                  href={`mailto:${publicEnv.supportEmail}`}
                  className="flex items-center gap-2 hover:text-[#FFFFFF] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#B69A65]" />
                  <span>{publicEnv.supportEmail}</span>
                </a>
              )}
              {publicEnv.supportPhone && (
                <a
                  href={`tel:${publicEnv.supportPhone.replace(/[^\d+]/g, "")}`}
                  className="flex items-center gap-2 hover:text-[#FFFFFF] transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#B69A65]" />
                  <span>{publicEnv.supportPhone}</span>
                </a>
              )}
              {publicEnv.whatsappNumber && (
                <a
                  href={`https://wa.me/${publicEnv.whatsappNumber.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#FFFFFF] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#B69A65]" />
                  <span>WhatsApp Support</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Scope Notice */}
        <div className="mt-12 border-t border-[#F5F1E8]/15 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[13px] text-[#DCE5DA]/80">
          <p>
            © {new Date().getFullYear()} {BRAND.name} ({BRAND.domain}). All rights
            reserved.
          </p>
          <p>
            AGAPI coordinates home elder-care services and does not provide
            virtual or in-person doctor consultations.
          </p>
        </div>
      </div>
    </footer>
  );
}
