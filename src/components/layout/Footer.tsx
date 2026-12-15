import Link from "next/link";
import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { AgapiLogo } from "@/components/brand/AgapiLogo";
import { BRAND } from "@/config/brand";
import { CORE_SERVICES } from "@/config/services";
import { publicEnv } from "@/lib/env";

const MARQUEE_ITEMS = [
  ...CORE_SERVICES.map((s) => ({
    label: s.shortTitle,
    href: `/services/${s.slug}`,
    image: s.imagePath,
    alt: s.imageAlt,
  })),
  {
    label: "Family Care",
    href: "/about",
    image: "/images/hero-family-care.jpg",
    alt: "Elderly Indian parents smiling in a sunlit home living room",
  },
];

export function Footer() {
  return (
    <footer className="bg-[#ffffff] border-t border-[#e7e7e9] pt-14 pb-10">
      {/* Category Marquee Row (DESIGN.md footer-category-card) */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pb-12">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {MARQUEE_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group block space-y-2.5"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] border-2 border-[#ffffff] bg-[#9e9ea7]/20 ring-1 ring-[#e7e7e9]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 220px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <p className="text-[14px] font-medium leading-[17px] text-[#0d0c22] group-hover:text-[#ea4c89] transition-colors">
                {item.label}
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* Main Footer Link Row */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between border-b border-[#e7e7e9] pb-8">
          <AgapiLogo size="md" />

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[14px] font-semibold leading-[20px] text-[#0d0c22]"
          >
            <Link href="/services" className="hover:text-[#524b63]">
              For Families
            </Link>
            <Link href="/how-it-works" className="hover:text-[#524b63]">
              How It Works
            </Link>
            <Link href="/care-partners" className="hover:text-[#524b63]">
              Care Partners
            </Link>
            <Link href="/about" className="hover:text-[#524b63]">
              About
            </Link>
            <Link href="/faq" className="hover:text-[#524b63]">
              FAQs
            </Link>
            <Link href="/contact" className="hover:text-[#524b63]">
              Support
            </Link>
          </nav>

          <div className="flex items-center gap-4 text-[13px] font-medium text-[#524b63]">
            {publicEnv.supportEmail && (
              <a
                href={`mailto:${publicEnv.supportEmail}`}
                aria-label="Email AGAPI Support"
                className="inline-flex items-center gap-1.5 hover:text-[#0d0c22]"
              >
                <Mail className="h-4 w-4 text-[#0d0c22]" />
                <span>{publicEnv.supportEmail}</span>
              </a>
            )}
            {publicEnv.supportPhone && (
              <a
                href={`tel:${publicEnv.supportPhone}`}
                aria-label="Call AGAPI Support"
                className="inline-flex items-center gap-1.5 hover:text-[#0d0c22] tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#0d0c22]" />
                <span>{publicEnv.supportPhone}</span>
              </a>
            )}
          </div>
        </div>

        {/* Legal Row */}
        <div className="pt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[14px] font-normal leading-[20px] text-[#6e6d7a]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span>
              © {new Date().getFullYear()} {BRAND.name} ({BRAND.domain})
            </span>
            <Link href="/terms" className="hover:text-[#0d0c22]">
              Terms
            </Link>
            <Link href="/privacy-policy" className="hover:text-[#0d0c22]">
              Privacy
            </Link>
            <Link href="/refund-policy" className="hover:text-[#0d0c22]">
              Refund Policy
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] text-[#6e6d7a]">
            <span>Kanpur, Uttar Pradesh</span>
            <span>·</span>
            <span>No doctor consultations</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
