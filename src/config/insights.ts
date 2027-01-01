export interface InsightItem {
  id: string;
  tag: string;
  title: string;
  summary: string;
  href: string;
  linkLabel: string;
}

/**
 * Curated platform announcements and practical elder-care guides.
 * Uses only factual platform information (no fabricated dates or statistics).
 */
export const HOME_INSIGHTS: InsightItem[] = [
  {
    id: "kanpur-launch",
    tag: "Platform Update",
    title: "Now Operational in Kanpur — Building Across India",
    summary:
      "AGAPI has launched home nursing, physiotherapy, partner lab collection, and elderly companionship across 14 Kanpur PIN zones as the foundation for wider expansion.",
    href: "/elder-care/kanpur",
    linkLabel: "Check Kanpur availability",
  },
  {
    id: "visit-purpose",
    tag: "Care Guide",
    title: "Companionship vs. 90-Minute Nursing Visits",
    summary:
      "Learn how non-clinical companionship supports daily emotional wellbeing and why scheduled 90-minute nursing sessions focus clinical care effectively.",
    href: "/membership#purpose",
    linkLabel: "Read visit breakdown",
  },
  {
    id: "remote-coordination",
    tag: "Family Guide",
    title: "Coordinating Parents' Care From Another City",
    summary:
      "How outstation and NRI families maintain separate parent profiles, verify Kanpur eligibility, and receive timestamped check-in and visit updates.",
    href: "/family-care",
    linkLabel: "Explore Family Care",
  },
];
