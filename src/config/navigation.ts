export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Services", href: "/services" },
  { label: "Membership Plans", href: "/membership" },
  { label: "About Us", href: "/about" },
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
    { label: "Membership Plans", href: "/membership" },
    { label: "Kanpur Availability", href: "/elder-care/kanpur" },
    { label: "Family Care Coordination", href: "/family-care" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Book a Service", href: "/book" },
    { label: "FAQs", href: "/faq" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Become a Care Partner", href: "/care-partners" },
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Cancellation & Refund Policy", href: "/refund-policy" },
  ],
} as const;
