export interface NavSubItem {
  label: string;
  description?: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
}

export const SERVICE_DROPDOWN_ITEMS: NavSubItem[] = [
  {
    label: "All Elder Care Services",
    description: "Browse complete service catalog & pricing",
    href: "/services",
  },
  {
    label: "Elder Care at Home",
    description: "Holistic senior support across home care categories",
    href: "/elder-care",
  },
  {
    label: "Elderly Caretaker & Attendant",
    description: "Scheduled personal care & daily routine assistance",
    href: "/elderly-caretaker",
  },
  {
    label: "Home Nursing Care",
    description: "Post-hospital recovery, vitals & wound dressing",
    href: "/home-nursing",
  },
  {
    label: "Physiotherapy at Home",
    description: "Mobility, knee pain & post-surgery rehabilitation",
    href: "/physiotherapy-at-home",
  },
  {
    label: "Elderly Companionship",
    description: "Conversations, accompanied walks & digital help",
    href: "/elderly-companionship",
  },
  {
    label: "Pathology Sample Collection",
    description: "Doorstep lab collection via authorized partners",
    href: "/services/pathology-sample-collection",
  },
];

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services", children: SERVICE_DROPDOWN_ITEMS },
  { label: "Membership Plans", href: "/membership" },
  { label: "Contact Us", href: "/contact" },
];

export const FOOTER_LINKS = {
  services: [
    { label: "Elder Care at Home", href: "/elder-care" },
    { label: "Elderly Caretaker", href: "/elderly-caretaker" },
    { label: "Home Nursing", href: "/home-nursing" },
    { label: "Physiotherapy at Home", href: "/physiotherapy-at-home" },
    { label: "Elderly Companionship", href: "/elderly-companionship" },
    {
      label: "Pathology Sample Collection",
      href: "/services/pathology-sample-collection",
    },
  ],
  families: [
    { label: "Membership Plans", href: "/membership" },
    { label: "Service Locations", href: "/locations" },
    { label: "Kanpur Care Services", href: "/elder-care/kanpur" },
    { label: "Elder Care Blog & Guides", href: "/blog" },
    { label: "Family Care Coordination", href: "/family-care" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Book a Service", href: "/book" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Become a Care Partner", href: "/care-partners" },
    { label: "FAQs", href: "/faq" },
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Cancellation & Refund Policy", href: "/refund-policy" },
  ],
} as const;
