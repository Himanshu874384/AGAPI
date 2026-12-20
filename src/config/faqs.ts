export interface FaqItem {
  id: string;
  category: "General" | "Booking & Pricing" | "Care & Trust" | "Families Living Away";
  question: string;
  answer: string;
}

export const GENERAL_FAQS: FaqItem[] = [
  {
    id: "where-available",
    category: "General",
    question: "Where is AGAPI currently operational in India?",
    answer:
      "AGAPI is building a nationwide elder-care platform across India, with active operations currently launched in Kanpur, Uttar Pradesh. Families in other Indian cities can check city readiness and express interest for upcoming expansion.",
  },
  {
    id: "what-is-agapi",
    category: "General",
    question: "What elder-care services does AGAPI coordinate?",
    answer:
      "AGAPI coordinates four core home elder-care services: Nursing at Home, Physiotherapy at Home, Pathology Sample Collection (fulfilled through authorized partner diagnostic laboratories), and Elderly Companionship. AGAPI does not offer virtual or in-person doctor consultations.",
  },
  {
    id: "book-care-flow",
    category: "Booking & Pricing",
    question: "How do families request and confirm a service?",
    answer:
      "Select Book Care, verify your parent's city or PIN code, choose the service and preferred slot, and add your parent's profile and emergency contact. Where operational (currently Kanpur), our operations team confirms availability before assigning a verified care partner.",
  },
  {
    id: "remote-booking",
    category: "Families Living Away",
    question: "I live in another city or abroad. Can I manage care for my parents?",
    answer:
      "Yes. AGAPI is designed for families separated by work or geography. You can maintain separate profiles and local emergency contacts for one or both parents, submit bookings remotely, and review timestamped check-in/check-out records and visit updates in your dashboard.",
  },
  {
    id: "vetting-standards",
    category: "Care & Trust",
    question: "How are AGAPI care professionals verified before visiting parents?",
    answer:
      "Every nurse, physiotherapist, pathology collection partner, and companion submits identity documents and relevant qualifications through our Care Partner portal. No professional is marked verified or assigned until an AGAPI administrator manually reviews and approves their credentials.",
  },
  {
    id: "doctor-consultations",
    category: "General",
    question: "Does AGAPI provide virtual or in-person doctor consultations?",
    answer:
      "No. AGAPI focuses strictly on coordinated home care—nursing support, physiotherapy at home, partner lab sample collection, and non-clinical companionship. For diagnoses or prescriptions, please consult your parent's treating doctor.",
  },
];
