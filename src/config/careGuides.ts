export interface CareGuideFaq {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface CareGuideDefinition {
  slug: string;
  path: string;
  eyebrow: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  introParagraph: string;
  imagePath: string;
  imageAlt: string;
  serviceCatalogHref: string;
  bookingHref: string;
  bookingLabel: string;
  detailedExplanationTitle: string;
  detailedExplanation: string[];
  whoNeedsIt: string[];
  whatProfessionalDoes: string[];
  scopeBoundaryNote: string;
  benefits: { title: string; detail: string }[];
  howAgapiArranges: { step: string; title: string; detail: string }[];
  relatedLinks: { label: string; href: string }[];
  faqs: CareGuideFaq[];
}

export const CARE_GUIDES: Record<string, CareGuideDefinition> = {
  "elder-care": {
    slug: "elder-care",
    path: "/elder-care",
    eyebrow: "Elder Care Platform · India",
    seoTitle: "Elder Care at Home | Senior Citizen Care Services – Agapi",
    metaDescription:
      "Arrange dependable elder care at home in India. AGAPI coordinates verified home nursing, physiotherapy, pathology collection, and companionship—serving Kanpur.",
    keywords: [
      "elder care at home",
      "elder care services in India",
      "senior citizen care services",
      "geriatric care at home",
      "care for ageing parents",
    ],
    h1: "Comprehensive Elder Care at Home for Ageing Parents",
    introParagraph:
      "Caring for elderly parents at home requires balancing physical safety, routine medical follow-through, mobility support, and human companionship—without turning home into a hospital ward.",
    imagePath: "/images/hero-family-care.jpg",
    imageAlt:
      "Elderly Indian parents relaxed at home receiving attentive family and caregiver support",
    serviceCatalogHref: "/services",
    bookingHref: "/book",
    bookingLabel: "Book Elder Care Service",
    detailedExplanationTitle: "What Modern Home-Based Elder Care Covers",
    detailedExplanation: [
      "As parents grow older, families rarely face just one isolated need. An ageing mother recovering from knee surgery may need short-duration physiotherapy alongside periodic nursing checks, while a father living alone benefits from regular companionship and morning blood sample collection without waiting in crowded diagnostic queues.",
      "AGAPI brings these distinct home-care pillars under one coordinated family workspace. Instead of relying on unverified local referrals or informal word-of-mouth helpers, families can request specific visits or monthly care memberships with clear check-in tracking and coordinator oversight.",
      "We do not offer virtual or in-person doctor consultations; rather, we work alongside the care plan already advised by your parent's treating physician and keep outstation children informed after each visit.",
    ],
    whoNeedsIt: [
      "Adult children living in another Indian city or overseas who coordinate parent care remotely",
      "Senior citizens transitioning home after hospitalization, fracture recovery, or surgery",
      "Older parents living independently who value routine check-ins and dignified daily help",
      "Working couples balancing full-time careers alongside caring for ageing parents at home",
    ],
    whatProfessionalDoes: [
      "Admin-verified Nursing at Home: vital signs monitoring, wound dressing, and prescribed medication support",
      "Guided Physiotherapy at Home: joint stiffness, balance training, gait practice, and post-surgical rehab",
      "Partner Pathology Sample Collection: calm early-morning blood draws arranged via authorized partner labs",
      "Elderly Companionship: unhurried conversations, accompanied neighborhood walks, reading, and phone/video call assistance",
    ],
    scopeBoundaryNote:
      "AGAPI coordinates non-clinical companionship, licensed home nursing, physiotherapy, and partner lab collection. Medical diagnosis, prescriptions, and doctor consultations remain strictly outside AGAPI's scope.",
    benefits: [
      {
        title: "One Family Dashboard for Both Parents",
        detail:
          "Maintain separate care profiles, age notes, routine preferences, and mandatory emergency contacts for each parent.",
      },
      {
        title: "Verified Credentials Before Entry",
        detail:
          "Every care partner submits identity and qualification records reviewed by AGAPI operations before any family assignment.",
      },
      {
        title: "Transparent Check-In & Updates",
        detail:
          "Timestamped visit arrival, departure logs, and structured post-visit observations keep distant families connected.",
      },
    ],
    howAgapiArranges: [
      {
        step: "01",
        title: "Verify City Availability",
        detail:
          "Enter your parent's city or 6-digit PIN code (currently operational in Kanpur, UP).",
      },
      {
        step: "02",
        title: "Select Care Type or Membership",
        detail:
          "Choose a single nursing/physio/lab/companion booking or a recurring monthly membership plan.",
      },
      {
        step: "03",
        title: "Coordinator Review & Assignment",
        detail:
          "Our human coordination team confirms care scope and assigns a verified professional.",
      },
      {
        step: "04",
        title: "Guided Visit & Family Update",
        detail:
          "Receive structured completion logs and coordinator follow-through after the visit.",
      },
    ],
    relatedLinks: [
      { label: "Explore Monthly Membership Plans", href: "/membership" },
      { label: "Kanpur Operational Availability", href: "/elder-care/kanpur" },
      { label: "Elderly Caretaker & Attendant Guide", href: "/elderly-caretaker" },
      { label: "Signs Parents May Need Elder Care", href: "/blog/signs-your-parents-may-need-professional-elder-care" },
    ],
    faqs: [
      {
        id: "ec-1",
        category: "General",
        question: "What services are included under AGAPI elder care at home?",
        answer:
          "AGAPI coordinates four distinct services at home: Nursing at Home, Physiotherapy at Home, partner laboratory Pathology Sample Collection, and non-clinical Elderly Companionship, alongside structured monthly Membership Plans.",
      },
      {
        id: "ec-2",
        category: "Locations",
        question: "Where is AGAPI elder care currently available?",
        answer:
          "AGAPI is built as an India-wide platform and is currently operational across active PIN codes in Kanpur, Uttar Pradesh. Families in other cities can express interest for upcoming expansion.",
      },
      {
        id: "ec-3",
        category: "General",
        question: "Can NRIs or children living in Bengaluru, Mumbai, or Delhi book for parents?",
        answer:
          "Yes. You can create a family account from anywhere, add separate profiles and local emergency contacts for your parents, book services, and view visit updates remotely.",
      },
      {
        id: "ec-4",
        category: "Clinical",
        question: "Does AGAPI include home or online doctor consultations?",
        answer:
          "No. AGAPI does not provide virtual or in-person doctor consultations. Our nurses follow prescriptions issued by your parent's treating physician.",
      },
    ],
  },

  "elderly-caretaker": {
    slug: "elderly-caretaker",
    path: "/elderly-caretaker",
    eyebrow: "Caretaker & Attendant Support",
    seoTitle: "Elderly Caretaker at Home | Trusted Attendant Care – Agapi",
    metaDescription:
      "Arrange verified elderly caretaker and personal assistance at home in India. Scheduled visits, companionship, and nursing shifts—currently serving Kanpur.",
    keywords: [
      "elderly caretaker at home",
      "caretaker for elderly parents",
      "old age attendant at home",
      "caregiver for senior citizens",
      "part time elderly caretaker",
    ],
    h1: "Trusted Elderly Caretaker & Attendant Support at Home",
    introParagraph:
      "Finding a respectful, accountable caretaker for elderly parents requires more than unverified phone numbers—it calls for structured screening, clear role boundaries, and coordinator backup.",
    imagePath: "/images/service-companionship.jpg",
    imageAlt:
      "Elderly Indian mother comfortably talking and having tea with a respectful home caretaker",
    serviceCatalogHref: "/services/elderly-companionship",
    bookingHref: "/book?service=elderly-companionship",
    bookingLabel: "Request Caretaker Support",
    detailedExplanationTitle: "Understanding Caretaker, Attendant & Nursing Roles",
    detailedExplanation: [
      "Families searching for an elderly caretaker or old-age attendant at home often have very different day-to-day needs: some parents are independent yet need unhurried company, gentle meal reminders, accompanied evening walks, or help reading bills and taking prescriptions safely; others recovering from illness need trained shift support.",
      "On AGAPI, we separate non-clinical daily assistance and Elderly Companionship from licensed clinical Nursing at Home (such as wound care, injections, or vitals monitoring). This protects both your parents and care clarity—ensuring medical tasks are handled only by qualified ANM/GNM/B.Sc. nurses, while non-clinical support focuses on safety, presence, and everyday living ease.",
      "Depending on availability and coordinator assessment in Kanpur, families can schedule recurring 1-hour companionship/assistance sessions under monthly plans or request structured nursing shifts when clinical supervision is needed.",
    ],
    whoNeedsIt: [
      "Seniors living alone who feel anxious or isolated during work hours",
      "Elderly mothers or fathers needing patient assistance with daily routines, walks, or errands",
      "Families looking for scheduled daytime companionship rather than 24/7 live-in domestic help",
      "Parents who benefit from both scheduled visits and monthly coordinator follow-ups",
    ],
    whatProfessionalDoes: [
      "Unhurried companionship, conversation, newspaper/book reading, and cognitive recreation",
      "Gentle mobility supervision during morning or evening neighborhood walks",
      "Accompanying seniors to routine appointments, banks, pharmacies, or family-approved outings",
      "Helping seniors stay connected with children abroad through smartphones and video calls",
      "Coordinating escalations with family members if extra clinical nursing support is needed",
    ],
    scopeBoundaryNote:
      "Care companions and non-clinical attendants do not administer injections, prescribe treatment, or perform invasive nursing procedures. Clinical nursing interventions require booking AGAPI Nursing at Home.",
    benefits: [
      {
        title: "Screened & Accountable Caregivers",
        detail:
          "Identity documents and role suitability are manually verified by AGAPI administrators prior to assignment.",
      },
      {
        title: "Respectful Dignity at Home",
        detail:
          "Matched thoughtfully for patient communication, cultural comfort, and reliable punctuality.",
      },
      {
        title: "Escalation to Nursing When Needed",
        detail:
          "If your parent's needs shift from daily companionship to medical recovery, you can add Home Nursing seamlessly.",
      },
    ],
    howAgapiArranges: [
      {
        step: "01",
        title: "Share Care Preferences",
        detail:
          "Indicate daily routine needs, language comfort, and whether non-clinical companionship or nursing is required.",
      },
      {
        step: "02",
        title: "Confirm Local Eligibility",
        detail:
          "Verify active coverage at your parent's PIN code in our operational city (Kanpur, UP).",
      },
      {
        step: "03",
        title: "Verified Match by Coordinator",
        detail:
          "Our operations team assigns an approved care partner and shares verified profile details.",
      },
      {
        step: "04",
        title: "Ongoing Visit Accountability",
        detail:
          "Every scheduled session includes check-in/check-out records and summary updates in your dashboard.",
      },
    ],
    relatedLinks: [
      { label: "Home Nursing vs. Elderly Caretaker Guide", href: "/blog/home-nursing-vs-elderly-caretaker" },
      { label: "How to Choose the Right Caretaker", href: "/blog/how-to-choose-the-right-elderly-caretaker" },
      { label: "Explore Companionship Details & Pricing", href: "/services/elderly-companionship" },
      { label: "Explore Nursing at Home", href: "/home-nursing" },
    ],
    faqs: [
      {
        id: "ect-1",
        category: "Caretaker",
        question: "What is the difference between an elderly caretaker and a home nurse?",
        answer:
          "An elderly caretaker or companion assists with non-clinical daily living, safety supervision, walks, and social company. A home nurse holds formal clinical qualifications (ANM, GNM, or B.Sc. Nursing) to check vitals, dress wounds, and administer prescribed medications.",
      },
      {
        id: "ect-2",
        category: "Caretaker",
        question: "Does AGAPI verify caretakers before sending them home?",
        answer:
          "Yes. Care partners submit identity and experience documentation during onboarding, and administrators manually review and approve profiles before any family assignment.",
      },
      {
        id: "ect-3",
        category: "Bookings",
        question: "Can I book part-time scheduled visits instead of full-time live-in help?",
        answer:
          "Yes. AGAPI focuses on structured scheduled visits (starting with 1-hour companionship sessions under monthly memberships and scheduled daytime support shifts where approved in Kanpur).",
      },
      {
        id: "ect-4",
        category: "General",
        question: "Can families request a female or male caretaker based on parent comfort?",
        answer:
          "Families can specify comfort preferences during booking so the operations coordinator reviews availability and assigns an appropriate verified professional.",
      },
    ],
  },

  "home-nursing": {
    slug: "home-nursing",
    path: "/home-nursing",
    eyebrow: "Clinical Home Nursing",
    seoTitle: "Home Nursing Services for Elderly | Nurse at Home – Agapi",
    metaDescription:
      "Verified home nursing services for elderly parents in India. Post-hospital nursing care, vital monitoring, wound dressing & prescribed medications (Kanpur).",
    keywords: [
      "home nursing services",
      "nursing care at home",
      "nurse for elderly at home",
      "post hospitalisation nursing care",
      "home nurse for parents",
    ],
    h1: "Qualified Home Nursing Services for Elderly Parents",
    introParagraph:
      "Post-hospital recovery and ongoing clinical care are gentler in the familiarity of home—handled by verified ANM, GNM, and B.Sc. nurses working strictly within prescribed doctor guidance.",
    imagePath: "/images/service-nursing.jpg",
    imageAlt:
      "Qualified Indian home nurse checking blood pressure for an elderly gentleman in a peaceful home",
    serviceCatalogHref: "/services/nursing-at-home",
    bookingHref: "/book?service=nursing-at-home",
    bookingLabel: "Book Home Nursing",
    detailedExplanationTitle: "Clinical Nursing Support Without Hospital Stress",
    detailedExplanation: [
      "Returning home after surgery, cardiac stabilization, pneumonia, or joint procedures leaves many families uncertain about wound care, daily vitals, and medication timing. Repeated trips back to an outpatient clinic tire frail seniors and increase exposure risks.",
      "AGAPI coordinates both focused 90-minute nursing support visits (available in Assisted Care and Complete Care plans), single nursing visits, and 8–12 hour day shifts depending on clinical need and Kanpur staff availability.",
      "Every clinical intervention—including injections or medication administration—is delivered strictly against a valid written prescription from your parent's treating doctor, with clear arrival and post-visit notes logged in your family dashboard.",
    ],
    whoNeedsIt: [
      "Seniors recovering at home after surgical procedures or hospital discharge",
      "Elderly parents requiring routine monitoring of blood pressure, blood glucose, pulse, or SpO2",
      "Patients needing regular, hygienic wound dressing or prescribed catheter/feeding tube hygiene within nurse scope",
      "Bedridden seniors needing respectful nursing assistance alongside family care",
    ],
    whatProfessionalDoes: [
      "Accurate vital signs measurement (BP, heart rate, temperature, SpO2, blood sugar monitoring)",
      "Aseptic wound dressing and post-surgical incision checks as advised by the surgeon",
      "Medication administration and dosage adherence strictly per valid physician prescription",
      "Personal hygiene care and safe positioning assistance for seniors with limited mobility",
      "Logging clinical observations and communicating visit summaries to outstation family members",
    ],
    scopeBoundaryNote:
      "All clinical nursing procedures depend on valid physician prescriptions, clinical assessment, and professional nursing scope. AGAPI does not offer doctor consultations or emergency ICU ambulance services.",
    benefits: [
      {
        title: "Qualified Nursing Credentials",
        detail:
          "Nursing care is assigned to verified ANM, GNM, or B.Sc. Nursing professionals.",
      },
      {
        title: "Structured Shift & Visit Formats",
        detail:
          "Choose short 60/90-minute focused clinical visits or longer day shifts without unnecessary lock-ins.",
      },
      {
        title: "Remote Family Transparency",
        detail:
          "Vitals notes, check-in timestamps, and follow-up observations appear directly in your Family Dashboard.",
      },
    ],
    howAgapiArranges: [
      {
        step: "01",
        title: "Share Prescription & Care Scope",
        detail:
          "Describe your parent's condition, discharge summary requirements, and doctor prescription details.",
      },
      {
        step: "02",
        title: "Confirm Kanpur Coverage",
        detail:
          "Verify your parent's PIN code and preferred morning, afternoon, or day-shift schedule.",
      },
      {
        step: "03",
        title: "Clinical Scope Review",
        detail:
          "AGAPI operations verifies suitability and matches an admin-approved qualified nurse.",
      },
      {
        step: "04",
        title: "Home Visit & Logged Observations",
        detail:
          "The nurse completes check-in, performs approved care, and records post-visit updates for your family.",
      },
    ],
    relatedLinks: [
      { label: "View Nursing Pricing & Duration Options", href: "/services/nursing-at-home" },
      { label: "Home Nursing in Kanpur", href: "/elder-care/kanpur" },
      { label: "Explore Complete Care Membership", href: "/membership" },
      { label: "Home Nursing vs. Elderly Caretaker Guide", href: "/blog/home-nursing-vs-elderly-caretaker" },
    ],
    faqs: [
      {
        id: "hn-1",
        category: "Nursing",
        question: "Are nurses verified and qualified before visiting elderly parents?",
        answer:
          "Yes. Nursing roles are open only to ANM, GNM, or B.Sc. Nursing professionals whose identity and registration certificates are manually reviewed by AGAPI before assignment.",
      },
      {
        id: "hn-2",
        category: "Nursing",
        question: "Is a doctor's prescription mandatory for injections or clinical care?",
        answer:
          "Yes. Nurses administer medications, injections, or clinical wound care strictly in line with a valid written prescription from your parent's treating doctor.",
      },
      {
        id: "hn-3",
        category: "Membership",
        question: "Why does AGAPI include 90-minute nursing visits in membership plans?",
        answer:
          "Scheduled 90-minute nursing visits allow qualified nurses to check vitals, complete dressing or prescribed medication support calmly, and update families—ideal for seniors who do not require 12-hour round-the-clock supervision.",
      },
      {
        id: "hn-4",
        category: "Bookings",
        question: "Where can I book home nursing right now?",
        answer:
          "Home nursing bookings are currently live across operational PIN codes in Kanpur, Uttar Pradesh, as AGAPI prepares to expand to additional Indian cities.",
      },
    ],
  },

  "physiotherapy-at-home": {
    slug: "physiotherapy-at-home",
    path: "/physiotherapy-at-home",
    eyebrow: "Mobility & Rehabilitation",
    seoTitle: "Physiotherapy at Home for Seniors | Elderly Rehab – Agapi",
    metaDescription:
      "Book verified BPT/MPT physiotherapists for home physiotherapy in India. Gentle knee pain, joint stiffness, balance & post-surgery rehab (active in Kanpur).",
    keywords: [
      "physiotherapy at home",
      "home physiotherapist for elderly",
      "senior citizen physiotherapy",
      "physiotherapy for knee pain at home",
      "post surgery physiotherapy at home",
    ],
    h1: "Gentle Physiotherapy at Home for Senior Citizens",
    introParagraph:
      "Consistent mobility and joint care are easier to sustain when qualified physiotherapists guide exercises inside your parent's actual home environment—without tiring traffic commutes.",
    imagePath: "/images/service-physio.jpg",
    imageAlt:
      "Indian physiotherapist guiding an elderly woman through comfortable seated knee and arm mobility exercises at home",
    serviceCatalogHref: "/services/physiotherapy-at-home",
    bookingHref: "/book?service=physiotherapy-at-home",
    bookingLabel: "Book Home Physiotherapy",
    detailedExplanationTitle: "Why Home Physiotherapy Works Better for Older Adults",
    detailedExplanation: [
      "Elderly patients recovering from knee replacement, hip fractures, stroke weakness, or age-related stiffness often miss outpatient clinic sessions simply because climbing stairs, getting into cars, and waiting in crowded reception rooms causes pain and exhaustion.",
      "Home physiotherapy solves travel strain while allowing verified BPT/MPT physiotherapists to assess real-world home movements—helping seniors practice standing safely from their own bed or chair, navigating corridor steps, and rebuilding balance to reduce fall risk.",
      "Every session runs 45 to 60 minutes at your parent's pace, with structured mobility observations shared back to outstation children in the AGAPI Family Dashboard.",
    ],
    whoNeedsIt: [
      "Seniors managing chronic knee osteoarthritis, back stiffness, or shoulder discomfort",
      "Parents undergoing post-surgical rehabilitation after knee/hip replacement or fracture fixation",
      "Elderly individuals experiencing unsteadiness who need guided balance and fall-prevention routines",
      "Post-stroke seniors needing patient, progressive gait and limb movement support per physician clearance",
    ],
    whatProfessionalDoes: [
      "Guided range-of-motion and gentle strengthening exercises for knees, hips, and shoulders",
      "Safe standing, sit-to-stand transfer training, and indoor gait supervision",
      "Balance and coordination drills tailored to home pathways to lower fall risk",
      "Post-surgical joint mobilization following written orthopedic or neurology clearance",
      "Post-session mobility notes updated for family caregivers and outstation children",
    ],
    scopeBoundaryNote:
      "Physiotherapy outcomes vary with age, consistency, and underlying medical health. AGAPI provides qualified support without promising guaranteed cures, and recent surgical/stroke cases require physician clearance.",
    benefits: [
      {
        title: "Zero Travel Fatigue",
        detail:
          "Eliminates stressful clinic commutes that often disrupt physiotherapy consistency for seniors.",
      },
      {
        title: "1-on-1 BPT / MPT Attention",
        detail:
          "Undivided 45–60 minute focus inside your parent's familiar living space.",
      },
      {
        title: "Single Sessions & 5-Session Packs",
        detail:
          "Start with an initial home session or choose a 5-session mobility pack once suitability is confirmed.",
      },
    ],
    howAgapiArranges: [
      {
        step: "01",
        title: "Share Mobility Goals & History",
        detail:
          "Note knee pain, recent surgery dates, or physician clearance notes during booking.",
      },
      {
        step: "02",
        title: "Pick Preferred Home Slot",
        detail:
          "Select morning or afternoon timings aligned with your parent's energy levels.",
      },
      {
        step: "03",
        title: "Verified Physiotherapist Assignment",
        detail:
          "AGAPI assigns a credential-verified BPT or MPT physiotherapist in active areas (Kanpur).",
      },
      {
        step: "04",
        title: "Track Progress Remotely",
        detail:
          "Review check-in timestamps and session feedback directly inside your family dashboard.",
      },
    ],
    relatedLinks: [
      { label: "View Physiotherapy Pricing & Packs", href: "/services/physiotherapy-at-home" },
      { label: "Home Safety Checklist for Seniors", href: "/blog/how-to-make-your-home-safer-for-elderly-parents" },
      { label: "Physiotherapy at Home in Kanpur", href: "/elder-care/kanpur" },
      { label: "Book Home Physiotherapy", href: "/book?service=physiotherapy-at-home" },
    ],
    faqs: [
      {
        id: "pt-1",
        category: "Physiotherapy",
        question: "What qualifications do AGAPI physiotherapists hold?",
        answer:
          "All physiotherapists are required to hold BPT (Bachelor of Physiotherapy) or MPT (Master of Physiotherapy) degrees, manually reviewed by AGAPI before onboarding.",
      },
      {
        id: "pt-2",
        category: "Physiotherapy",
        question: "Do we need physiotherapy machines at home before booking?",
        answer:
          "Usually no clinic equipment is required for mobility, stiffness, or balance training. Therapists use safe home chairs and simple guidance tailored to your parent's living room.",
      },
      {
        id: "pt-3",
        category: "Physiotherapy",
        question: "Should we get surgeon clearance before post-surgery home physiotherapy?",
        answer:
          "Yes. For recent joint replacement, fracture surgery, or stroke recovery, please upload or share your treating doctor's fitness-for-physiotherapy clearance notes.",
      },
      {
        id: "pt-4",
        category: "Locations",
        question: "Where is home physiotherapy currently open for booking?",
        answer:
          "Home physiotherapy visits are currently operational across Kanpur PIN codes, including Civil Lines, Swaroop Nagar, Kakadeo, Kalyanpur, and Kidwai Nagar.",
      },
    ],
  },

  "elderly-companionship": {
    slug: "elderly-companionship",
    path: "/elderly-companionship",
    eyebrow: "Non-Clinical Companionship",
    seoTitle: "Elderly Companionship Services | Senior Companion – Agapi",
    metaDescription:
      "Warm, reliable elderly companionship services for parents living alone in India. Unhurried conversation, walks, reading & digital help—serving Kanpur.",
    keywords: [
      "elderly companionship services",
      "companion for senior citizens",
      "companion for elderly parents living alone",
      "non medical elderly assistance",
      "senior citizen emotional support",
    ],
    h1: "Thoughtful Elderly Companionship for Parents at Home",
    introParagraph:
      "Even when seniors are physically stable, long quiet afternoons take an emotional toll. Warm, respectful human companionship restores routine, conversation, and confidence.",
    imagePath: "/images/service-companionship.jpg",
    imageAlt:
      "Smiling elderly Indian mother enjoying tea, morning paper, and unhurried conversation with a care companion",
    serviceCatalogHref: "/services/elderly-companionship",
    bookingHref: "/book?service=elderly-companionship",
    bookingLabel: "Book Companionship Session",
    detailedExplanationTitle: "Human Presence That Respects Independence",
    detailedExplanation: [
      "Many elderly parents do not want to feel treated like hospital patients—especially when they manage everyday routines independently while adult children live in Bengaluru, Delhi, Mumbai, or abroad. What they miss most is calm conversation, sharing tea with someone patient, going for an accompanied park walk, or having trusted help navigating smartphones and bank apps.",
      "AGAPI Elderly Companionship is purposefully non-clinical. Companions focus on dignified social engagement, gentle accompaniment, tech assistance, and mindful check-ins—never interfering with family privacy or assuming medical roles.",
      "Families can book single companionship sessions or include 4 to 8 monthly companionship visits alongside coordinator home visits through AGAPI Membership Plans.",
    ],
    whoNeedsIt: [
      "Independent elderly mothers or fathers spending long days alone while children work or live abroad",
      "Seniors who hesitate to go for morning/evening walks alone due to mild unsteadiness",
      "Parents who enjoy reading, board games, music, or unhurried conversation",
      "Older adults needing patient, recurring help with video calls, UPI apps, or appointment accompaniment",
    ],
    whatProfessionalDoes: [
      "Unhurried, respectful conversation, active listening, and reading books or newspapers aloud",
      "Accompanying senior citizens during morning or evening neighborhood walks",
      "Assisting with board games, hobbies, gentle technology use, and video calls with grandchildren",
      "Accompanying seniors safely to routine appointments, banks, or family-approved social outings",
      "Sharing warm post-visit updates with outstation family members via the AGAPI dashboard",
    ],
    scopeBoundaryNote:
      "Elderly Companionship is strictly non-clinical. Companions do not check medical parameters with clinical liability, administer injections, or prescribe therapy.",
    benefits: [
      {
        title: "Alleviates Daytime Isolation",
        detail:
          "Provides reliable, anticipated social visits that brighten the week for parents living alone.",
      },
      {
        title: "Gradual Trust & Dignity",
        detail:
          "Introducing help through companionship and walk accompaniment preserves your parent's sense of autonomy.",
      },
      {
        title: "Built Into Monthly Memberships",
        detail:
          "Available as individual sessions or structured 4×, 6×, and 8× monthly companionship bundles.",
      },
    ],
    howAgapiArranges: [
      {
        step: "01",
        title: "Tell Us About Your Parent's Interests",
        detail:
          "Share preferred languages, favourite routines, walk timings, and companionship preferences.",
      },
      {
        step: "02",
        title: "Confirm Location & Plan",
        detail:
          "Verify active city eligibility (currently live in Kanpur) and pick single visits or a monthly plan.",
      },
      {
        step: "03",
        title: "Thoughtful Coordinator Matching",
        detail:
          "Our local coordinator assigns a verified companion matched for temperament and respectfulness.",
      },
      {
        step: "04",
        title: "Family Check-Ins & Activity Notes",
        detail:
          "Review check-in/out logs and friendly activity updates from your Family Dashboard.",
      },
    ],
    relatedLinks: [
      { label: "View Companionship Pricing & Duration", href: "/services/elderly-companionship" },
      { label: "Compare Monthly Companion Plans", href: "/membership" },
      { label: "Support Ageing Parents While Living Away", href: "/blog/how-to-support-ageing-parents-living-away" },
      { label: "Elderly Companionship in Kanpur", href: "/elder-care/kanpur" },
    ],
    faqs: [
      {
        id: "comp-1",
        category: "Companionship",
        question: "How is Elderly Companionship different from nursing or clinical care?",
        answer:
          "Elderly Companionship is non-clinical emotional and everyday social support—conversations, walks, reading, games, accompanied errands, and tech help. Nursing procedures require booking Home Nursing.",
      },
      {
        id: "comp-2",
        category: "Companionship",
        question: "Can a companion help my parents join video calls or use WhatsApp safely?",
        answer:
          "Yes. Patiently assisting seniors with smartphones, video calls, and digital comfort is one of our most requested companionship activities.",
      },
      {
        id: "comp-3",
        category: "Membership",
        question: "How many companionship visits are included in monthly plans?",
        answer:
          "AGAPI Companion includes 4 × 1-hour companionship sessions per month, Assisted Care includes 6 × 1-hour sessions, and Complete Care includes 8 × 1-hour sessions.",
      },
      {
        id: "comp-4",
        category: "General",
        question: "Are companions verified before entering my parent's home?",
        answer:
          "Yes. All companions undergo manual identity verification and onboarding checks by AGAPI administrators prior to assignment.",
      },
    ],
  },
};
