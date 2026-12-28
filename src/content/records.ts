import type { AchievementItem, AdmissionsInfo, ContactInfo } from "@/types/content";

export const achievementsData: AchievementItem[] = [
  {
    id: "ach-preview-1",
    title: "[PREVIEW] Academic Recognition Highlight",
    category: "Academic",
    date: "2026-05-15T10:00:00+05:30",
    summary:
      "Placeholder record only. No percentages, rankings, or student names are displayed until officially verified.",
    description:
      "[PREVIEW] Replace with verified board results, institutional recognition, or approved student accomplishments with documentary support.",
    status: "published",
    isPreview: true,
  },
  {
    id: "ach-preview-2",
    title: "[PREVIEW] Sports & Cultural Participation",
    category: "Sports",
    date: "2026-02-10T10:00:00+05:30",
    summary:
      "Placeholder record illustrating how sports and cultural milestones are presented once approved.",
    description:
      "[PREVIEW] Publish only verified honors with permission from participants and families where identifiable individuals are named.",
    status: "published",
    isPreview: true,
  },
];

export const admissionsData: AdmissionsInfo = {
  cycleLabel: "[PREVIEW] Upcoming Academic Year — Dates Pending Confirmation",
  bannerNote:
    "Unified admissions information for both School levels and Pre-University (1st & 2nd PUC). This site does not collect online applications, documents, or fee payments.",
  overview:
    "[PREVIEW] Families seeking admission across school classes or 1st / 2nd PUC follow one coordinated admissions process through the official campus office. Exact dates, seat availability, and eligibility criteria will be updated strictly upon institutional approval.",
  steps: [
    {
      stepNumber: 1,
      title: "Explore Academic Levels",
      description:
        "Review the confirmed school levels and Pre-University (1st & 2nd PUC) details on the Academics page.",
    },
    {
      stepNumber: 2,
      title: "Contact the Admissions Office",
      description:
        "Reach out during official office hours using verified phone/email channels or visit the campus office in person.",
    },
    {
      stepNumber: 3,
      title: "Submit Documents at the Office",
      description:
        "Complete the official application form and document verification directly with the institution (no online uploads on this site).",
    },
    {
      stepNumber: 4,
      title: "Confirmation & Orientation",
      description:
        "Receive official admission confirmation and academic calendar details from the school/PU office.",
    },
  ],
  requiredDocuments: [
    "[PREVIEW] Previous school transfer certificate / leaving certificate (as applicable).",
    "[PREVIEW] Verified mark sheet / progress report from the previous academic year.",
    "[PREVIEW] Student birth certificate copy (where required by board rules).",
    "[PREVIEW] Recent passport-size photographs of the student.",
    "[PREVIEW] Official list of required documents to be confirmed by the admissions office.",
  ],
  importantDates: [
    {
      label: "Enquiry & Prospectus Availability",
      value: "[PREVIEW] To be announced",
      note: "Updated once institutional schedule is approved.",
    },
    {
      label: "School Admissions Window",
      value: "[PREVIEW] To be announced",
    },
    {
      label: "1st & 2nd PUC Admissions Window",
      value: "[PREVIEW] To be announced",
      note: "Typically aligned with SSLC / board result declaration.",
    },
    {
      label: "Academic Session Commencement",
      value: "[PREVIEW] To be announced",
    },
  ],
  eligibilityByLevel: [
    {
      levelId: "primary",
      levelTitle: "Primary School",
      criteria: "[PREVIEW] Age and entry requirements as per confirmed state/board guidelines.",
    },
    {
      levelId: "middle",
      levelTitle: "Middle School",
      criteria: "[PREVIEW] Completion of the preceding class with valid school records.",
    },
    {
      levelId: "secondary",
      levelTitle: "Secondary School",
      criteria: "[PREVIEW] Completion of preceding class; subject options subject to confirmation.",
    },
    {
      levelId: "pre-university",
      levelTitle: "Pre-University (1st & 2nd PUC)",
      criteria:
        "[PREVIEW] SSLC / Class 10 (or recognized equivalent) pass certificate for 1st PUC; official transfer eligibility for 2nd PUC.",
      notes: "Exact stream-specific criteria to be confirmed by the institution.",
    },
  ],
  faqs: [
    {
      question: "Is the PU College a separate institution with a different website?",
      answer:
        "No. Shri Renuka Vidya Peetha School & PU College operates as one unified institution. Pre-University (1st and 2nd PUC, Classes 11–12) shares the same brand, navigation, facilities, and admissions office.",
    },
    {
      question: "Can I submit an admission application or pay fees online here?",
      answer:
        "No. This website provides verified information and contact guidance only. Official applications, document verification, and fee procedures are handled directly by the admissions office.",
    },
    {
      question: "When will exact admission dates and subject combinations be published?",
      answer:
        "[PREVIEW] Official dates, confirmed classes, and PUC subject combinations are currently marked as preview placeholders and will be updated as soon as the institution approves them.",
    },
    {
      question: "How do I switch between English and Kannada?",
      answer:
        "A dedicated language switcher hook is reserved in the site header and mobile menu. Once the owner attaches the approved language script at launch, visitors will be able to switch languages across the site.",
    },
  ],
  isPreview: true,
};

export const contactData: ContactInfo = {
  officeName: "Admissions & Administrative Office",
  addressLines: [
    "Shri Renuka Vidya Peetha School & PU College",
    "[PREVIEW] Verified street address, town/city, district, and PIN code pending confirmation.",
  ],
  addressVerified: false,
  phone: undefined,
  phoneVerified: false,
  email: undefined,
  emailVerified: false,
  officeHours: [
    "[PREVIEW] Official working days and admissions desk hours to be confirmed.",
  ],
  officeHoursVerified: false,
  mapsUrl: undefined,
  mapsVerified: false,
  whatsappUrl: undefined,
  whatsappVerified: false,
  socialLinks: [],
  isPreview: true,
};
