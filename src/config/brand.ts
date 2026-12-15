import type { ServiceAreaSeed } from "@/types/domain";

export const BRAND = {
  name: "AGAPI",
  domain: "agapicare.in",
  tagline: "Love Deserves Better Care.",
  meaning: "Unconditional love",
  coreMessage:
    "Even when you cannot be physically present, your parents deserve dependable care.",
  heroHeadline: "Because Your Parents Deserve the Best Care.",
  heroSupporting:
    "Reliable, compassionate and professionally managed elder-care services for the people who have always cared for you.",
  launchCity: "Kanpur",
  launchState: "Uttar Pradesh",
  launchCountry: "India",
  currency: "INR",
  locale: "en-IN",
} as const;

export const COLOR_TOKENS = [
  {
    name: "Ink Primary",
    token: "--color-primary",
    hex: "#0d0c22",
    role: "Primary ink pill CTAs, headlines, shot & service titles",
    contrast: "19.5:1 on White Canvas (AAA)",
  },
  {
    name: "White Canvas",
    token: "--color-canvas",
    hex: "#ffffff",
    role: "Gallery-first page background, header, footer, story cards",
    contrast: "21:1 with Ink Black (AAA)",
  },
  {
    name: "Accent Pink",
    token: "--color-accent",
    hex: "#ea4c89",
    role: "Search submit, highlighted hero phrase, check bullets, story stats",
    contrast: "4.5:1 large/UI accent on White & Pink Tint",
  },
  {
    name: "Lilac Tab Surface",
    token: "--color-surface-tab",
    hex: "#faf9fb",
    role: "Toggle trays, active search tabs, quiet portal surfaces",
    contrast: "18.8:1 with Ink Primary (AAA)",
  },
  {
    name: "Plum Surface",
    token: "--color-surface-plum",
    hex: "#3a3546",
    role: "PRO+ style status badges & active tab labels",
    contrast: "11.8:1 with White text (AAA)",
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
