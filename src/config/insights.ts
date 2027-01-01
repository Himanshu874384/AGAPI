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
 * Links directly to published editorial guides in /blog.
 */
export const HOME_INSIGHTS: InsightItem[] = [
  {
    id: "choose-caretaker",
    tag: "Family Checklist",
    title: "How to Choose the Right Elderly Caretaker",
    summary:
      "What families should check—from credential review and language compatibility to emergency escalation and transparent visit logging.",
    href: "/blog/how-to-choose-the-right-elderly-caretaker",
    linkLabel: "Read caretaker checklist",
  },
  {
    id: "nursing-vs-caretaker",
    tag: "Care Scope",
    title: "Home Nursing vs. Elderly Caretaker: Key Differences",
    summary:
      "Understand when your parent needs a qualified ANM/GNM home nurse versus non-clinical daily assistance or companionship.",
    href: "/blog/home-nursing-vs-elderly-caretaker",
    linkLabel: "Compare care scopes",
  },
  {
    id: "living-away",
    tag: "Remote Families",
    title: "How to Support Ageing Parents When Living Away",
    summary:
      "Practical ways adult children in other cities or abroad can organize trusted routines, emergency contacts, and home care updates.",
    href: "/blog/how-to-support-ageing-parents-living-away",
    linkLabel: "Read remote care guide",
  },
];
