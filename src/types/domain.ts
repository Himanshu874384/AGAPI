export type UserRole =
  | "customer"
  | "care_professional"
  | "operations_manager"
  | "super_admin";

export type ServiceSlug =
  | "nursing-at-home"
  | "physiotherapy-at-home"
  | "pathology-sample-collection"
  | "elderly-companionship";

export type ServiceCategoryType =
  | "clinical_nursing"
  | "rehabilitation"
  | "diagnostic_logistics"
  | "non_clinical_companionship";

export type ProfessionalCategory =
  | "nurse"
  | "physiotherapist"
  | "pathology_collector"
  | "companion";

export type VerificationStatus =
  | "pending_review"
  | "under_verification"
  | "approved"
  | "rejected"
  | "suspended";

export type BookingStatus =
  | "requested"
  | "under_review"
  | "confirmed"
  | "assigned"
  | "in_progress"
  | "completed"
  | "cancelled"
  | "rejected";

export type PaymentStatus =
  | "unpaid"
  | "pending"
  | "paid"
  | "partially_refunded"
  | "refunded";

export interface ServiceDefinition {
  slug: ServiceSlug;
  name: string;
  shortTitle: string;
  imagePath: string;
  imageAlt: string;
  categoryType: ServiceCategoryType;
  categoryLabel: string;
  tagline: string;
  shortDescription: string;
  whoNeedsIt: string[];
  offerings: string[];
  benefits: string[];
  howItWorks: string[];
  qualificationsSummary: string;
  scopeDisclaimer: string;
  indicativeTiers: {
    tierName: string;
    durationLabel: string;
    pricePaise: number;
    note?: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface ServiceAreaSeed {
  city: string;
  state: string;
  localityName: string;
  pinCode: string;
  isActive: boolean;
}
