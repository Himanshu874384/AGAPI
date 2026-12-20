import type { ServiceAreaSeed } from "@/types/domain";

export const BRAND = {
  name: "AGAPI",
  domain: "agapicare.in",
  tagline: "Love Deserves Better Care.",
  meaning: "Unconditional love",
  coreMessage:
    "Even when you cannot be physically present, your parents deserve dependable care.",
  heroHeadline: "Compassionate Elder Care, Wherever Life Takes You.",
  heroSupporting:
    "AGAPI connects families with trusted elder-care professionals, helping them arrange dependable care, support, and companionship for their loved ones.",
  availabilityTitle: "Where AGAPI Is Currently Available",
  availabilitySupporting:
    "AGAPI is building a trusted elder-care network across India. Our services are currently available in Kanpur, Uttar Pradesh, as we expand our network to serve more families.",
  comingSoonMessage:
    "Coming Soon – We're working towards bringing trusted elder care to more cities across India.",
  launchCity: "Kanpur",
  launchState: "Uttar Pradesh",
  launchCountry: "India",
  currency: "INR",
  locale: "en-IN",
} as const;

export const COLOR_TOKENS = [
  {
    name: "Deep Forest Green",
    token: "--brand-forest",
    hex: "#173D32",
    role: "Primary buttons, navigation accents, authoritative headings",
    contrast: "11.5:1 on Warm Ivory (AAA)",
  },
  {
    name: "Dark Evergreen",
    token: "--brand-evergreen",
    hex: "#102E26",
    role: "Selected dark feature bands & footer background",
    contrast: "13.9:1 with White text (AAA)",
  },
  {
    name: "Warm Ivory",
    token: "--brand-ivory",
    hex: "#F5F1E8",
    role: "Primary canvas — warm, residential, non-hospital comfort",
    contrast: "12.8:1 with Charcoal (AAA)",
  },
  {
    name: "Soft Sage",
    token: "--brand-sage",
    hex: "#DCE5DA",
    role: "Secondary editorial surfaces & service highlight bands",
    contrast: "9.8:1 with Charcoal (AAA)",
  },
  {
    name: "Muted Champagne Gold",
    token: "--brand-gold",
    hex: "#B69A65",
    role: "Selective subtle accents, thin hairline rules, premium markers",
    contrast: "5.2:1 on Dark Evergreen (AA)",
  },
] as const;

export const KANPUR_INITIAL_AREAS: ServiceAreaSeed[] = [
  { city: "Kanpur", state: "Uttar Pradesh", localityName: "Civil Lines", pinCode: "208001", isActive: true },
  { city: "Kanpur", state: "Uttar Pradesh", localityName: "Swaroop Nagar", pinCode: "208002", isActive: true },
  { city: "Kanpur", state: "Uttar Pradesh", localityName: "Tilak Nagar & Khalasi Line", pinCode: "208002", isActive: true },
  { city: "Kanpur", state: "Uttar Pradesh", localityName: "Kakadeo & Pandu Nagar", pinCode: "208025", isActive: true },
  { city: "Kanpur", state: "Uttar Pradesh", localityName: "Kalyanpur", pinCode: "208017", isActive: true },
  { city: "Kanpur", state: "Uttar Pradesh", localityName: "Kidwai Nagar", pinCode: "208011", isActive: true },
  { city: "Kanpur", state: "Uttar Pradesh", localityName: "Govind Nagar", pinCode: "208006", isActive: true },
  { city: "Kanpur", state: "Uttar Pradesh", localityName: "Shastri Nagar", pinCode: "208005", isActive: true },
  { city: "Kanpur", state: "Uttar Pradesh", localityName: "Gumti No. 5 & Ashok Nagar", pinCode: "208012", isActive: true },
  { city: "Kanpur", state: "Uttar Pradesh", localityName: "Indira Nagar & Ratanpur", pinCode: "208026", isActive: true },
  { city: "Kanpur", state: "Uttar Pradesh", localityName: "Barra", pinCode: "208027", isActive: true },
  { city: "Kanpur", state: "Uttar Pradesh", localityName: "Lal Bangla & Jajmau", pinCode: "208007", isActive: true },
  { city: "Kanpur", state: "Uttar Pradesh", localityName: "Shyam Nagar", pinCode: "208013", isActive: true },
  { city: "Kanpur", state: "Uttar Pradesh", localityName: "Kanpur Cantt", pinCode: "208004", isActive: true },
];
