import type { ServiceDefinition } from "@/types/domain";

/**
 * Canonical 4 services offered by AGAPI.
 * IMPORTANT: AGAPI does NOT offer doctor consultations (virtual or in-person).
 */
export const CORE_SERVICES: ServiceDefinition[] = [
  {
    slug: "nursing-at-home",
    name: "Nursing at Home",
    shortTitle: "Nursing",
    imagePath: "/images/service-nursing.jpg",
    imageAlt:
      "A qualified Indian home nurse checking blood pressure for an elderly father seated comfortably in a sunlit living room.",
    categoryType: "clinical_nursing",
    categoryLabel: "Clinical Nursing Support",
    tagline: "Qualified, respectful nursing support in the comfort of home.",
    shortDescription:
      "Structured home nursing assistance for post-hospitalization recovery, vital signs monitoring, wound care, and prescribed medication support.",
    whoNeedsIt: [
      "Seniors recovering at home after surgery or hospital discharge",
      "Elderly parents who require regular vital checks or wound dressing",
      "Families needing dependable day or night nursing shifts",
    ],
    offerings: [
      "Elderly nursing assistance & hygiene support",
      "Post-hospitalization nursing care",
      "Wound dressing as advised by the treating physician",
      "Vital signs monitoring (BP, pulse, temperature, SpO2, blood glucose)",
      "Medication administration strictly as prescribed",
      "Basic nursing procedures within professional nursing scope",
      "Short-visit and extended shift nursing support",
    ],
    benefits: [
      "Avoids exhausting hospital commutes for routine nursing needs",
      "Verified nursing qualifications reviewed prior to assignment",
      "Check-in/check-out records and family care updates after visits",
    ],
    howItWorks: [
      "Select Nursing at Home and share the care requirements and doctor instructions.",
      "AGAPI operations team reviews clinical scope, location, and timing.",
      "A qualified, verified nurse is assigned after booking confirmation.",
      "Families receive structured visit logs and updates in their dashboard.",
    ],
    qualificationsSummary:
      "Services are assigned to ANM, GNM, or B.Sc. Nursing professionals whose credentials are reviewed by AGAPI before assignment.",
    scopeDisclaimer:
      "Nursing care depends on clinical assessment, valid prescriptions where applicable, professional scope of practice, and staff availability. AGAPI does not provide doctor consultations or medical diagnoses.",
    indicativeTiers: [
      {
        tierName: "Single Nursing Visit",
        durationLabel: "Up to 60 mins",
        pricePaise: 70000,
        note: "Indicative Kanpur launch pricing — confirmed upon review",
      },
      {
        tierName: "Day Shift Nursing Support",
        durationLabel: "12 Hours",
        pricePaise: 180000,
        note: "Indicative Kanpur launch pricing — confirmed upon review",
      },
    ],
    faqs: [
      {
        question: "Do I need a doctor's prescription for medication administration or injections?",
        answer:
          "Yes. Nurses administer medications or carry out clinical procedures only against a valid written prescription from your parent's treating doctor.",
      },
      {
        question: "Which neighbourhoods in Kanpur does AGAPI serve for home nursing?",
        answer:
          "We coordinate home nursing visits across Civil Lines, Swaroop Nagar, Kakadeo, Kalyanpur, Kidwai Nagar, Govind Nagar, Shastri Nagar, Barra, Lal Bangla, Shyam Nagar, and Kanpur Cantt.",
      },
      {
        question: "Can I book home nursing in Kanpur if I live in another city or abroad?",
        answer:
          "Yes. Working children in other cities or overseas can create a family account, submit the booking with their parent's local emergency contact, and read check-in/check-out records and nursing updates remotely.",
      },
      {
        question: "Does AGAPI provide a doctor visit along with home nursing?",
        answer:
          "No. AGAPI focuses exclusively on home care coordination (nursing, physiotherapy, partner lab sample collection, and companionship) and does not offer virtual or in-person doctor consultations.",
      },
    ],
  },
  {
    slug: "physiotherapy-at-home",
    name: "Physiotherapy at Home",
    shortTitle: "Physiotherapy",
    imagePath: "/images/service-physio.jpg",
    imageAlt:
      "An Indian physiotherapist guiding a smiling elderly woman through gentle seated mobility exercises at home.",
    categoryType: "rehabilitation",
    categoryLabel: "Guided Mobility & Rehabilitation",
    tagline: "Gentle, structured home physiotherapy for strength and mobility.",
    shortDescription:
      "One-on-one physiotherapy sessions at home focused on joint comfort, balance, post-surgical mobility, and age-appropriate strength exercises.",
    whoNeedsIt: [
      "Seniors experiencing knee, hip, or back stiffness",
      "Parents recovering mobility after joint replacement or fractures",
      "Elders who benefit from supervised balance and fall-prevention exercises",
    ],
    offerings: [
      "Mobility improvement & gait training",
      "Joint stiffness management",
      "Post-surgical rehabilitation support",
      "Balance and coordination exercises",
      "Gentle strength and flexibility routines",
      "Age-related mobility support",
    ],
    benefits: [
      "Eliminates travel strain to crowded outpatient clinics",
      "Consistent 1-on-1 attention inside a familiar home space",
      "Session notes shared with family members living near or far",
    ],
    howItWorks: [
      "Book Physiotherapy at Home and note any surgical history or mobility goals.",
      "AGAPI confirms suitability and assigns a qualified physiotherapist.",
      "Sessions take place at your parent's home with guided exercises.",
      "Progress observations are logged in your family dashboard.",
    ],
    qualificationsSummary:
      "Delivered by BPT / MPT qualified physiotherapists verified by AGAPI operations prior to onboarding.",
    scopeDisclaimer:
      "Physiotherapy outcomes vary based on age, health condition, and consistency. AGAPI provides qualified support but does not guarantee specific medical recovery outcomes or offer doctor consultations.",
    indicativeTiers: [
      {
        tierName: "Single Home Physiotherapy Session",
        durationLabel: "45–60 mins",
        pricePaise: 80000,
        note: "Indicative Kanpur launch pricing — confirmed upon review",
      },
      {
        tierName: "5-Session Mobility Pack",
        durationLabel: "5 × 45–60 mins",
        pricePaise: 375000,
        note: "Indicative Kanpur launch pricing — confirmed upon review",
      },
    ],
    faqs: [
      {
        question: "How long does a typical home physiotherapy session last?",
        answer:
          "Most sessions run between 45 and 60 minutes depending on your parent's stamina and the agreed exercise plan.",
      },
      {
        question: "Do we need physiotherapy equipment at home before booking?",
        answer:
          "No special clinic machines are required for standard mobility, joint stiffness, or balance sessions. Your physiotherapist guides gentle exercises using safe household seating and any doctor-advised aids.",
      },
      {
        question: "Which areas in Kanpur are covered for physiotherapy at home?",
        answer:
          "Our verified BPT and MPT physiotherapists cover Civil Lines, Swaroop Nagar, Tilak Nagar, Kakadeo, Kalyanpur, Kidwai Nagar, Govind Nagar, Indira Nagar, and surrounding Kanpur PIN codes.",
      },
      {
        question: "Can sessions be scheduled around family work hours?",
        answer:
          "Yes, you can choose preferred morning or afternoon slots during booking, and our Kanpur coordinator confirms the schedule.",
      },
    ],
  },
  {
    slug: "pathology-sample-collection",
    name: "Pathology Sample Collection",
    shortTitle: "Pathology",
    imagePath: "/images/service-pathology.jpg",
    imageAlt:
      "A trained phlebotomist calmly preparing a clean doorstep sample collection kit at an elderly gentleman's dining table.",
    categoryType: "diagnostic_logistics",
    categoryLabel: "Partner Lab Home Collection",
    tagline: "Calm, hygienic doorstep sample collection via authorized labs.",
    shortDescription:
      "Convenient home blood and sample collection coordinated through authorized partner laboratories, with digital report sharing for families.",
    whoNeedsIt: [
      "Seniors needing fasting morning blood tests without waiting in lab queues",
      "Parents undergoing routine diabetes, thyroid, or lipid monitoring",
      "Out-of-city children coordinating tests ordered by their parent's doctor",
    ],
    offerings: [
      "Select common wellness panels or upload a doctor's test prescription",
      "Doorstep sample collection by trained phlebotomists",
      "Fulfillment strictly through authorized partner diagnostic laboratories",
      "Digital report delivery notification once released by the partner lab",
    ],
    benefits: [
      "Safe early-morning fasting collection right at home",
      "Zero travel fatigue for elderly parents",
      "Out-of-city children can view booking status and report readiness",
    ],
    howItWorks: [
      "Choose tests or upload your prescription and pick a preferred collection slot.",
      "AGAPI coordinates with an authorized partner laboratory in Kanpur.",
      "A trained phlebotomist collects the sample at your parent's address.",
      "Reports are delivered digitally per the partner laboratory's turnaround.",
    ],
    qualificationsSummary:
      "Sample collection and testing are fulfilled exclusively through appropriately qualified phlebotomists and authorized partner laboratories.",
    scopeDisclaimer:
      "AGAPI coordinates home sample collection logistics with authorized partner laboratories and is not itself a diagnostic laboratory. AGAPI does not interpret test results or offer doctor consultations.",
    indicativeTiers: [
      {
        tierName: "Home Collection Coordination Fee",
        durationLabel: "Scheduled Slot",
        pricePaise: 25000,
        note: "Test fees depend on selected tests / partner lab rate card",
      },
    ],
    faqs: [
      {
        question: "Does AGAPI run its own pathology lab?",
        answer:
          "No. AGAPI coordinates doorstep collection and fulfills diagnostic testing through authorized partner laboratories.",
      },
      {
        question: "Can early-morning fasting blood sample collection be scheduled in Kanpur?",
        answer:
          "Yes. You can select early-morning collection slots (starting 7:00 AM–10:00 AM) so senior citizens do not have to delay breakfast or wait in clinic queues.",
      },
      {
        question: "How are lab reports shared with families living outside Kanpur?",
        answer:
          "Once the partner laboratory releases the digital report, families receive status visibility and updates directly in their AGAPI dashboard.",
      },
      {
        question: "Can I upload a prescription if I am ordering tests from another city?",
        answer:
          "Yes. You can upload your parent's prescription during booking and enter their Kanpur address and emergency contact.",
      },
    ],
  },
  {
    slug: "elderly-companionship",
    name: "Elderly Companionship",
    shortTitle: "Companionship",
    imagePath: "/images/service-companionship.jpg",
    imageAlt:
      "An elderly Indian mother sharing tea, a newspaper, and warm conversation with a friendly care companion on a sunny verandah.",
    categoryType: "non_clinical_companionship",
    categoryLabel: "Non-Clinical Care & Presence",
    tagline: "Warm, respectful human presence when seniors spend hours alone.",
    shortDescription:
      "Thoughtful non-clinical companionship—from unhurried conversations and morning walks to technology help and accompanied errands.",
    whoNeedsIt: [
      "Independent elders whose children live in another city or work long hours",
      "Seniors who enjoy conversation, reading, board games, or evening walks",
      "Parents who need calm assistance with video calls, smartphones, or outings",
    ],
    offerings: [
      "Unhurried, respectful conversation & emotional companionship",
      "Reading newspapers, books, or spiritual/literary texts aloud",
      "Accompanying seniors on morning or evening walks",
      "Assistance with smartphones, video calls with family, and daily tech",
      "Recreational games, light hobbies, and family-approved outings",
      "Accompanying seniors to non-clinical appointments or errands",
    ],
    benefits: [
      "Reduces isolation with consistent, dignified human connection",
      "Encourages gentle daily routine, walks, and mental engagement",
      "Gives families peace of mind through post-visit activity updates",
    ],
    howItWorks: [
      "Share your parent's interests, preferred language, and routine.",
      "AGAPI matches and confirms a screened companion for the chosen hours.",
      "Your parent enjoys attentive, non-clinical companionship at home.",
      "Receive a warm summary of activities and observations after the visit.",
    ],
    qualificationsSummary:
      "Care companions are screened for empathy, communication skills, and reliability through AGAPI's verification workflow.",
    scopeDisclaimer:
      "Elderly Companionship is strictly a non-clinical service. Companions do not perform nursing tasks, administer medications or injections, provide physiotherapy, or offer medical advice.",
    indicativeTiers: [
      {
        tierName: "Companion Visit (Half-Day)",
        durationLabel: "3 Hours",
        pricePaise: 60000,
        note: "Indicative Kanpur launch pricing — confirmed upon review",
      },
      {
        tierName: "Companion Visit (Extended)",
        durationLabel: "6 Hours",
        pricePaise: 110000,
        note: "Indicative Kanpur launch pricing — confirmed upon review",
      },
    ],
    faqs: [
      {
        question: "How is Elderly Companionship different from Nursing at Home?",
        answer:
          "Companionship is strictly non-clinical—focused on conversation, walks, reading, outings, and everyday digital help. For vitals, wound care, or prescribed medication support, please book Nursing at Home.",
      },
      {
        question: "Can we request a Hindi-speaking elderly caretaker or companion in Kanpur?",
        answer:
          "Yes. Mention your parent's preferred language, hobbies, and daily comfort notes during booking so our Kanpur coordinator matches a suitable screened companion.",
      },
      {
        question: "Can companions accompany seniors to walks, markets, or non-clinical errands?",
        answer:
          "Yes, companions support morning or evening walks and family-approved local outings within Kanpur, while non-clinical support excludes clinical procedures.",
      },
      {
        question: "Will I know how my parent's visit went?",
        answer:
          "Yes. After every completed visit, a structured family update summarizing activities and check-in/out times appears in your dashboard.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return CORE_SERVICES.find((service) => service.slug === slug);
}
