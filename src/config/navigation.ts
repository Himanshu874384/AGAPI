export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Family Care", href: "/family-care" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About Us", href: "/about" },
  { label: "Care Partners", href: "/care-partners" },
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
  families: [
    { label: "Home", href: "/" },
    { label: "Elder Care in Kanpur", href: "/elder-care-kanpur" },
    { label: "Family Care Overview", href: "/family-care" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Book a Service", href: "/book" },
    { label: "Family Dashboard", href: "/dashboard" },
    { label: "FAQs", href: "/faq" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Become a Care Partner", href: "/care-partners" },
    { label: "Contact & Support", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Refund Policy", href: "/refund-policy" },
  ],
} as const;
