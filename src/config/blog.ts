export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogArticle {
  slug: string;
  category: string;
  readTime: string;
  publishedAt: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  excerpt: string;
  imagePath: string;
  imageAlt: string;
  keyTakeaways: string[];
  sections: BlogSection[];
  relatedServiceLinks: { label: string; href: string }[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "how-to-choose-the-right-elderly-caretaker",
    category: "Caretaker Hiring Guide",
    readTime: "6 min read",
    publishedAt: "2026-12-20",
    title: "How to Choose the Right Elderly Caretaker",
    seoTitle: "How to Choose the Right Elderly Caretaker for Parents | Agapi",
    metaDescription:
      "A practical checklist for families in India choosing a verified elderly caretaker: screening steps, clinical vs non-clinical clarity, and accountability.",
    keywords: [
      "how to choose elderly caretaker",
      "verified caretaker for parents India",
      "elderly caretaker at home checklist",
    ],
    excerpt:
      "Choosing someone to enter your parents' home is a decision built on safety and trust. Use this structured checklist to evaluate screening, boundaries, and communication.",
    imagePath: "/images/service-companionship.jpg",
    imageAlt:
      "Elderly mother comfortably seated at home enjoying respectful conversation with a verified companion",
    keyTakeaways: [
      "Define whether your parent needs non-clinical daily assistance or licensed clinical nursing before hiring.",
      "Always verify identity documentation and operational vetting rather than relying on informal verbal referrals.",
      "Establish clear escalation channels, backup support, and transparent visit check-ins from day one.",
    ],
    sections: [
      {
        heading: "1. Start With the Actual Daily Need — Medical vs. Non-Medical",
        paragraphs: [
          "The most common mistake families make is using the word 'caretaker' for every stage of ageing. An independent parent who feels lonely during the afternoon needs patient companionship, safe walk accompaniment, and light routine help. A parent just discharged from surgery with stitches or daily injections requires a qualified ANM, GNM, or B.Sc. nurse.",
          "Separating clinical nursing from non-clinical personal support prevents unsafe expectations and ensures your parent receives appropriate expertise.",
        ],
      },
      {
        heading: "2. Prioritize Identity Verification & Manual Screening",
        paragraphs: [
          "Never allow an unverified caregiver into a home where seniors live alone. Ask providers how they collect identity documentation, address details, and role credentials—and whether an operations team reviews them before assignment.",
        ],
        bullets: [
          "Confirm valid government photo ID documentation is on file before the first visit.",
          "Verify relevant nursing (ANM/GNM/B.Sc.) or physiotherapy (BPT/MPT) certificates for clinical roles.",
          "Ask who supervises replacements if an assigned caregiver needs unplanned leave.",
        ],
      },
      {
        heading: "3. Look for Communication Comfort & Cultural Fit",
        paragraphs: [
          "Elderly parents often hesitate when someone new enters their routine. Speaking the parent's preferred language comfortably, maintaining calm patience, and respecting household habits matter deeply for long-term acceptance.",
          "Introduce assistance gradually—for example, starting with a scheduled 1-hour companionship visit or family coordinator check-in so your parent feels respected rather than supervised.",
        ],
      },
      {
        heading: "4. Insist on Visit Logs & Emergency Clarity",
        paragraphs: [
          "Especially when children live in another city or abroad, verbal assurances are rarely enough. Structured arrival check-ins, departure logs, and mandatory local emergency contacts ensure families stay informed and protected if an unexpected situation arises.",
        ],
      },
    ],
    relatedServiceLinks: [
      { label: "Explore Elderly Caretaker Support", href: "/elderly-caretaker" },
      { label: "Home Nursing vs. Caretaker Comparison", href: "/blog/home-nursing-vs-elderly-caretaker" },
      { label: "Book Elder Care Service", href: "/book" },
    ],
  },
  {
    slug: "what-does-an-elderly-caregiver-do-at-home",
    category: "Care Roles Explained",
    readTime: "5 min read",
    publishedAt: "2026-12-20",
    title: "What Does an Elderly Caregiver Do at Home?",
    seoTitle: "What Does an Elderly Caregiver Do at Home? | Agapi Guide",
    metaDescription:
      "Understand the day-to-day responsibilities of an elderly caregiver or companion at home—and what stays strictly within clinical nursing scope.",
    keywords: [
      "what does an elderly caregiver do",
      "elderly caregiver responsibilities at home",
      "companion for senior citizens at home",
    ],
    excerpt:
      "From morning routine encouragement and safe outdoor walks to digital help and visit updates, here is what respectful non-clinical caregiving looks like inside an Indian home.",
    imagePath: "/images/hero-family-care.jpg",
    imageAlt: "Elderly parents and family in a calm, sunlit Indian living room",
    keyTakeaways: [
      "Caregivers focus on safety presence, emotional reassurance, daily ease, and companionship.",
      "Activities include unhurried conversation, reading, accompanied walks, and technology help.",
      "Medical procedures such as injections or wound care belong exclusively to qualified home nurses.",
    ],
    sections: [
      {
        heading: "Companionship & Emotional Reassurance",
        paragraphs: [
          "Social isolation quietly impacts confidence, sleep, and appetite among older adults living alone. A dedicated caregiver or companion brings unhurried human presence—listening attentively, sharing tea, reading newspapers or favourite books, and engaging parents in cards, chess, or light conversation.",
        ],
      },
      {
        heading: "Mobility Encouragement & Accompanied Errands",
        paragraphs: [
          "Many seniors skip regular movement because family members worry about them stepping outdoors alone. Caregivers accompany elders during morning or evening neighborhood walks, help navigate uneven steps safely, and support visits to nearby pharmacies, banks, or routine doctor appointments.",
        ],
      },
      {
        heading: "Digital Connectivity & Everyday Routine Ease",
        paragraphs: [
          "Navigating smartphones, banking OTP alerts, or video calls can frustrate older parents. Companions calmly assist with video calls to children abroad, organizing reminders, or gently encouraging hydration and scheduled daily routines.",
        ],
      },
      {
        heading: "Clear Clinical Boundaries",
        paragraphs: [
          "On AGAPI, non-clinical caregivers and companions never attempt injections, IV drips, diagnostic interpretation, or physical rehabilitation exercises. When clinical support is required, qualified nurses or BPT/MPT physiotherapists step in under verified scope guidelines.",
        ],
      },
    ],
    relatedServiceLinks: [
      { label: "Elderly Companionship Services", href: "/elderly-companionship" },
      { label: "Explore AGAPI Companion Plan", href: "/membership" },
      { label: "Home Nursing Care", href: "/home-nursing" },
    ],
  },
  {
    slug: "signs-your-parents-may-need-professional-elder-care",
    category: "Family Assessment",
    readTime: "6 min read",
    publishedAt: "2026-12-21",
    title: "Signs Your Parents May Need Professional Elder Care",
    seoTitle: "Signs Your Parents May Need Elder Care at Home | Agapi",
    metaDescription:
      "Recognize subtle physical, medication, and emotional cues that indicate ageing parents could benefit from structured elder care support at home.",
    keywords: [
      "signs parents need elder care",
      "help for ageing parents living alone",
      "elder care services at home India",
    ],
    excerpt:
      "Ageing parents often insist everything is fine during brief phone calls. Here are gentle, practical signs that extra home support could safeguard their independence and wellbeing.",
    imagePath: "/images/service-nursing.jpg",
    imageAlt:
      "Home nurse calmly checking blood pressure for an elderly gentleman at home",
    keyTakeaways: [
      "Unopened medication strips, missed refills, or confusion around dosages deserve timely attention.",
      "Holding onto furniture while walking or declining outdoor outings signals mobility or confidence strain.",
      "Early companionship or weekly coordinator check-ins are far easier to adopt before a crisis.",
    ],
    sections: [
      {
        heading: "1. Changes in Medication Routine or Follow-Up Care",
        paragraphs: [
          "Notice if pill boxes are unsorted, prescriptions go unrefilled, or blood sugar/blood pressure monitoring gets skipped. Periodic home nursing visits can support regular vitals tracking and prescribed dosage adherence—while treating physicians remain in charge of medical decisions.",
        ],
      },
      {
        heading: "2. Hesitation With Stairs, Walking, or Standing",
        paragraphs: [
          "Watch closely during family visits: holding walls for support, stiffness when rising from a sofa, or avoiding evening walks can stem from joint discomfort or declining balance. Early guided physiotherapy at home supports strength and lowers fall risk.",
        ],
      },
      {
        heading: "3. Growing Quietness or Skipped Social Routines",
        paragraphs: [
          "When parents stop reading the morning paper, avoid neighborhood chats, or repeatedly express loneliness on video calls, structured companionship restores predictable warmth and routine without forcing residential relocation.",
        ],
      },
      {
        heading: "4. Difficulty Managing Diagnostic Tests & Clinic Travel",
        paragraphs: [
          "Skipping fasting blood tests simply because clinic travel feels exhausting can delay important monitoring for the treating physician. Home pathology collection arranged via authorized labs makes routine tests calm and manageable.",
        ],
      },
    ],
    relatedServiceLinks: [
      { label: "Explore Holistic Elder Care at Home", href: "/elder-care" },
      { label: "Physiotherapy at Home for Seniors", href: "/physiotherapy-at-home" },
      { label: "Home Safety Checklist for Elderly Parents", href: "/blog/how-to-make-your-home-safer-for-elderly-parents" },
    ],
  },
  {
    slug: "home-nursing-vs-elderly-caretaker",
    category: "Care Comparison",
    readTime: "5 min read",
    publishedAt: "2026-12-21",
    title: "Home Nursing vs Elderly Caretaker",
    seoTitle: "Home Nursing vs Elderly Caretaker at Home: Comparison | Agapi",
    metaDescription:
      "Compare home nursing vs elderly caretaker and companion support in India—qualifications, tasks covered, prescriptions, and how to choose right.",
    keywords: [
      "home nursing vs elderly caretaker",
      "difference between home nurse and attendant",
      "nurse for elderly at home India",
    ],
    excerpt:
      "Confused whether to book a qualified nurse or a personal caretaker/companion? Here is a clear side-by-side breakdown of roles, training, and safe care boundaries.",
    imagePath: "/images/service-nursing.jpg",
    imageAlt: "Qualified nurse assisting an elderly father in a comfortable home room",
    keyTakeaways: [
      "Home Nurses hold formal ANM, GNM, or B.Sc. Nursing training for clinical monitoring and wound care.",
      "Elderly Caretakers and Companions focus on non-clinical presence, safe walks, conversation, and daily ease.",
      "Many families combine both thoughtfully—for example through AGAPI Assisted Care or Complete Care memberships.",
    ],
    sections: [
      {
        heading: "When You Need Qualified Home Nursing",
        paragraphs: [
          "Choose Home Nursing whenever care touches clinical monitoring or surgical recovery—including checking blood pressure, blood glucose, SpO2, caring for healing wounds, administering prescribed medications or injections against a doctor's written order, or supporting post-hospital discharge stability.",
        ],
      },
      {
        heading: "When Elderly Caretaker or Companionship Fits Better",
        paragraphs: [
          "Choose Elderly Companionship or non-clinical caretaker support when your parent is medically stable at home but benefits from calm conversation, supervised outdoor walks, accompanied appointments, help with smartphones, or reassuring daytime company while family members work.",
        ],
      },
      {
        heading: "Side-by-Side Scope Summary",
        paragraphs: [
          "Understanding where each role starts and stops protects your parents from unqualified clinical advice and helps coordinators schedule the right professional immediately.",
        ],
        bullets: [
          "Credentials: Nurses require verified ANM/GNM/B.Sc. Nursing qualifications; companions undergo ID and suitability screening.",
          "Prescriptions: Nurses work strictly per written physician prescriptions; companions never perform clinical tasks.",
          "Combinations: AGAPI Assisted Care & Complete Care memberships bundle both companionship and scheduled 90-minute nursing support visits.",
        ],
      },
    ],
    relatedServiceLinks: [
      { label: "Explore Home Nursing Care", href: "/home-nursing" },
      { label: "Explore Elderly Caretaker Support", href: "/elderly-caretaker" },
      { label: "Compare Monthly Membership Plans", href: "/membership" },
    ],
  },
  {
    slug: "how-to-support-ageing-parents-living-away",
    category: "Outstation & NRI Families",
    readTime: "6 min read",
    publishedAt: "2026-12-22",
    title: "How to Support Ageing Parents When Living Away",
    seoTitle: "How to Care for Ageing Parents When Living Away in India | Agapi",
    metaDescription:
      "A step-by-step system for adult children living in other cities or abroad to coordinate elder care, emergency contacts, and home updates in India.",
    keywords: [
      "how to support ageing parents living away",
      "NRI parent care India",
      "how to arrange care for parents while living abroad",
    ],
    excerpt:
      "Managing your parents' daily comfort from Bengaluru, Mumbai, London, or Toronto takes a calm, repeatable framework—not constant panic calls across time zones.",
    imagePath: "/images/service-companionship.jpg",
    imageAlt: "Elderly mother smiling calmly over tea during a scheduled home check-in",
    keyTakeaways: [
      "Document emergency contacts, local physicians, and preferred hospital preferences in one shared place.",
      "Schedule predictable companionship or coordinator visits instead of waiting for crises.",
      "Use platforms with digital check-in logs and single-account multi-parent booking controls.",
    ],
    sections: [
      {
        heading: "1. Build a Reliable Local Emergency Circle First",
        paragraphs: [
          "Before coordinating home visits from afar, verify at least one trusted local relative or nearby family contact in your parents' city, keep current physician prescriptions photographed cleanly, and store local emergency phone numbers prominently at home and in your family profile.",
        ],
      },
      {
        heading: "2. Remove Cash Friction & Informal Booking Uncertainty",
        paragraphs: [
          "Elderly parents dislike handling cash negotiations or chasing unconfirmed attendants. Using a transparent online booking and digital payment platform lets adult children handle scheduling, service scope, and receipts remotely while parents simply welcome a verified professional.",
        ],
      },
      {
        heading: "3. Establish Rhythm With Monthly Care Memberships",
        paragraphs: [
          "Consistent monthly companionship sessions, periodic coordinator home visits, and scheduled nursing checks create a comforting rhythm. Parents build genuine familiarity with their coordinator, and families receive structured post-visit updates regardless of time zone.",
        ],
      },
    ],
    relatedServiceLinks: [
      { label: "Explore Family Care Coordination", href: "/family-care" },
      { label: "Compare AGAPI Membership Plans", href: "/membership" },
      { label: "Check Kanpur Service Availability", href: "/elder-care/kanpur" },
    ],
  },
  {
    slug: "how-to-make-your-home-safer-for-elderly-parents",
    category: "Home Safety Checklist",
    readTime: "6 min read",
    publishedAt: "2026-12-22",
    title: "How to Make Your Home Safer for Elderly Parents",
    seoTitle: "How to Make Your Home Safer for Elderly Parents India | Agapi",
    metaDescription:
      "Practical room-by-room senior home safety adjustments in India—lighting, bathroom grip, clutter-free pathways, and fall-prevention physiotherapy.",
    keywords: [
      "make home safer for elderly parents",
      "senior citizen home safety checklist India",
      "fall prevention for elderly at home",
    ],
    excerpt:
      "Small, thoughtful environmental changes inside Indian apartments and independent homes dramatically improve confidence and lower household trip and slip risks.",
    imagePath: "/images/service-physio.jpg",
    imageAlt:
      "Physiotherapist guiding an elderly parent safely in a bright, clutter-free living room",
    keyTakeaways: [
      "Prioritize warm night lighting between bedrooms and bathrooms where nocturnal trips occur most.",
      "Remove loose floor mats, trailing appliance cords, and slippery bath rugs.",
      "Pair physical home upgrades with gentle balance-strengthening physiotherapy where needed.",
    ],
    sections: [
      {
        heading: "Bathrooms: High-Grip Flooring & Grab Bars",
        paragraphs: [
          "Wet tiles remain one of the most common household slip hazards for older adults. Consider installing sturdy wall-mounted grab bars beside the toilet and shower area, using textured anti-slip strips or heavy-duty rubberized mats designed for wet rooms, and ensuring a sturdy seated shower chair if standing tires your parent.",
        ],
      },
      {
        heading: "Bedrooms & Hallways: Clear Walkways & Night Lights",
        paragraphs: [
          "Keep paths from the bedside to the bathroom completely free of low footstools, charging cables, or unsecured doormats. Motion-activated or plug-in warm night lights prevent disorientation during late-night walks without jarring harsh glare.",
        ],
      },
      {
        heading: "Support Balance With Guided Movement",
        paragraphs: [
          "Even the safest home feels restrictive if seniors lose leg strength or confidence turning around. A qualified home physiotherapist (BPT/MPT) can assess how your parent gets out of their specific bed or favorite sofa and build safe balance habits inside their real home layout.",
        ],
        bullets: [
          "Keep frequently used kitchen items and water bottles at waist height rather than overhead shelves.",
          "Ensure sturdy armrests on dining and living room chairs to help push up smoothly.",
          "Note: Always consult a treating doctor if sudden dizziness, unexplained weakness, or repeated falls occur.",
        ],
      },
    ],
    relatedServiceLinks: [
      { label: "Book Home Physiotherapy Assessment", href: "/physiotherapy-at-home" },
      { label: "Elder Care at Home Overview", href: "/elder-care" },
      { label: "Book a Service", href: "/book" },
    ],
  },
];

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
