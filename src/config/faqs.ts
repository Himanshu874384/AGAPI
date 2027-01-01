export interface FaqItem {
  id: string;
  category:
    | "Bookings"
    | "Nursing Visits"
    | "Companionship"
    | "Provider Verification"
    | "Membership"
    | "Payments & Cancellations"
    | "Family Coordination"
    | "General";
  question: string;
  answer: string;
}

export const GENERAL_FAQS: FaqItem[] = [
  {
    id: "booking-availability",
    category: "Bookings",
    question: "How do bookings and availability checks work?",
    answer:
      "Click Book a Service and enter your parent's city or 6-digit PIN code. Where AGAPI is currently live (Kanpur, Uttar Pradesh), you can select your service, date, and preferred window. Our coordinator reviews each booking manually before confirming and assigning a verified professional.",
  },
  {
    id: "nursing-visits-90",
    category: "Nursing Visits",
    question: "Why does AGAPI offer 90-minute nursing visits?",
    answer:
      "Some elderly individuals need periodic professional assistance rather than a nurse throughout the day. Scheduled nursing visits allow qualified professionals to focus on identified care needs, perform appropriate tasks within their scope and communicate relevant observations to the family. Those needing continuous supervision can arrange extended 8-hour or 12-hour shifts.",
  },
  {
    id: "companionship-vs-nursing",
    category: "Companionship",
    question: "What is included in Elderly Companionship vs. Nursing at Home?",
    answer:
      "Elderly Companionship is strictly non-clinical—covering meaningful conversation, reading, accompanied walks, recreational hobbies, and help with video calls. Nursing at Home covers clinical tasks within nursing scope such as vitals monitoring, wound care, and prescribed medication administration. AGAPI does not offer doctor consultations.",
  },
  {
    id: "provider-verification",
    category: "Provider Verification",
    question: "How are AGAPI care professionals verified before visiting parents?",
    answer:
      "Every nurse, physiotherapist, lab collection partner, and companion submits identity documents and relevant qualifications through our Care Partner portal. No professional is marked verified or assigned to a household until an AGAPI administrator reviews and approves their credentials.",
  },
  {
    id: "membership-plans",
    category: "Membership",
    question: "What is the difference between AGAPI's three monthly membership plans?",
    answer:
      "AGAPI Companion (₹4,999/month) focuses on regular companionship and coordinator check-ins; AGAPI Assisted Care (₹8,499/month) adds scheduled 90-minute nursing support visits and bi-weekly progress calls; AGAPI Complete Care (₹13,499/month) includes expanded companionship, nursing visits, an 8-hour nursing shift, and priority coordination.",
  },
  {
    id: "payments-cancellations",
    category: "Payments & Cancellations",
    question: "How do payments, cancellations, and refunds work?",
    answer:
      "Booking payments support UPI, debit/credit cards, and net banking once a request is operationally confirmed. Requests cancelled prior to operational confirmation or professional assignment incur zero cancellation fee, with refund tracking visible in your dashboard.",
  },
  {
    id: "family-coordination",
    category: "Family Coordination",
    question: "Can children living in another city or abroad manage care for both parents?",
    answer:
      "Yes. Your Family Dashboard lets you create separate profiles for both your mother and father, store local emergency contacts, track check-in/check-out records, and read structured post-visit updates from anywhere.",
  },
];
