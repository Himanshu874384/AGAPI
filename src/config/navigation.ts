export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Services", href: "/services" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Family Care", href: "/family-care" },
  { label: "About AGAPI", href: "/about" },
  { label: "Become a Care Partner", href: "/care-partners" },
  { label: "Contact Us", href: "/contact" },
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
    { label: "Kanpur Service Availability", href: "/elder-care/kanpur" },
    { label: "Family Care Overview", href: "/family-care" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Book Care", href: "/book" },
    { label: "Family Dashboard", href: "/dashboard" },
    { label: "FAQs", href: "/faq" },
  ],
  company: [
    { label: "About AGAPI", href: "/about" },
    { label: "Become a Care Partner", href: "/care-partners" },
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Refund Policy", href: "/refund-policy" },
  ],
} as const;
