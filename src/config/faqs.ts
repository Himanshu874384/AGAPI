export interface FaqItem {
  id: string;
  category: "General" | "Booking & Pricing" | "Care & Trust" | "Families Living Away";
  question: string;
  answer: string;
}

export const GENERAL_FAQS: FaqItem[] = [
  {
    id: "what-is-agapi",
    category: "General",
    question: "What services does AGAPI currently offer in Kanpur?",
    answer:
      "AGAPI coordinates four core elder-care services at home in Kanpur: Nursing at Home, Physiotherapy at Home, Pathology Sample Collection (fulfilled through authorized partner laboratories), and Elderly Companionship. AGAPI does not offer virtual or in-person doctor consultations.",
  },
  {
    id: "doctor-consultations",
    category: "General",
    question: "Can I book a doctor consultation or telemedicine call through AGAPI?",
    answer:
      "No. AGAPI focuses strictly on home care coordination—nursing assistance, guided physiotherapy, partner lab sample collection, and non-clinical companionship. For medical diagnoses or prescriptions, please consult your parent's treating physician.",
  },
  {
    id: "remote-booking",
    category: "Families Living Away",
    question: "I live in another city or abroad. Can I book and manage care for my parents in Kanpur?",
    answer:
      "Yes. You can create a family account, add separate profiles and emergency contacts for one or both parents, submit bookings for their Kanpur address, and receive structured check-in/check-out and care updates directly in your dashboard.",
  },
  {
    id: "confirmation-flow",
    category: "Booking & Pricing",
    question: "How are bookings confirmed during the Kanpur launch?",
    answer:
      "Once you submit a booking request, our Kanpur operations team reviews the service requirements, PIN code, and care professional availability, then confirms the booking and assigns an approved care professional.",
  },
  {
    id: "vetting-standards",
    category: "Care & Trust",
    question: "How are AGAPI care professionals onboarded?",
    answer:
      "Every applicant submits identity details, educational qualifications, and relevant registrations through our Care Partner portal. No professional is marked verified or assigned to a family until an AGAPI administrator reviews and approves their documents.",
  },
  {
    id: "companionship-vs-nursing",
    category: "Care & Trust",
    question: "What is the difference between Elderly Companionship and Nursing at Home?",
    answer:
      "Elderly Companionship is strictly non-clinical—covering conversation, walks, reading, recreational activities, and help with video calls or errands. Nursing at Home covers clinical support such as vital signs monitoring, wound dressing, and prescribed medication administration.",
  },
];
