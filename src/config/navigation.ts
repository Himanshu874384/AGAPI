export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Services", href: "/services" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About Us", href: "/about" },
  { label: "Become a Care Partner", href: "/care-partners" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_LINKS = {
  services: [
    { label: "Nursing at Home", href: "/services/nursing-at-home" },
    { label: "Physiotherapy at Home", href: "/services/physiotherapy-at-home" },
    {
      label: "Pathology Sample Collection",
      href: "/services/pathology-sample-collection",
    },
    { label: "Elderly Companionship", href: "/services/elderly-companionship" },
  ],
  company: [
    { label: "About AGAPI", href: "/about" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Become a Care Partner", href: "/care-partners" },
    { label: "FAQs", href: "/faq" },
    { label: "Contact & Support", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Refund & Cancellation Policy", href: "/refund-policy" },
  ],
} as const;
