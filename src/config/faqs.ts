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
    question: "What elder-care services does AGAPI offer in Kanpur?",
    answer:
      "AGAPI coordinates four core elder-care services at home in Kanpur: Nursing at Home, Physiotherapy at Home, Pathology Sample Collection (fulfilled through authorized partner laboratories), and Elderly Companionship. AGAPI does not offer virtual or in-person doctor consultations.",
  },
  {
    id: "book-nursing-kanpur",
    category: "Booking & Pricing",
    question: "How can I book home nursing or physiotherapy for my elderly parents in Kanpur?",
    answer:
      "You can submit a request online through the Book Care flow by choosing Nursing at Home or Physiotherapy at Home, selecting a preferred date and time slot, and adding your parent's profile and Kanpur address. Our operations team confirms availability before assigning a verified care professional.",
  },
  {
    id: "remote-booking",
    category: "Families Living Away",
    question: "I live in another city or abroad. Can I coordinate care for my parents in Kanpur?",
    answer:
      "Yes. You can create a family account, maintain separate care profiles and emergency contacts for one or both parents, submit bookings for their Kanpur residential address, and view timestamped check-in/check-out records and visit summaries in your dashboard.",
  },
  {
    id: "vetting-standards",
    category: "Care & Trust",
    question: "How are AGAPI care professionals verified before visiting my parents?",
    answer:
      "Every nurse, physiotherapist, lab collection partner, and companion submits identity details and relevant qualifications through our Care Partner portal. No applicant is marked verified or assigned to a household until an AGAPI administrator manually reviews and approves their documents.",
  },
  {
    id: "contact-agapi",
    category: "General",
    question: "How can families contact the AGAPI team in Kanpur?",
    answer:
      "Families can reach our Kanpur coordination and support team anytime through the Contact & Support page for booking guidance, care coordination questions, cancellations, or service feedback.",
  },
  {
    id: "doctor-consultations",
    category: "General",
    question: "Does AGAPI provide virtual or in-person doctor consultations?",
    answer:
      "No. AGAPI focuses exclusively on home elder-care coordination—nursing support, physiotherapy at home, authorized lab sample collection, and non-clinical companionship. For medical diagnoses or prescriptions, please consult your parent's treating doctor.",
  },
];
