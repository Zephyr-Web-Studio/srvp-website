import type { FacilityItem } from "@/types/content";

export const facilitiesData: FacilityItem[] = [
  {
    id: "fac-classrooms",
    slug: "classrooms",
    title: "Academic Classrooms",
    category: "Learning Spaces",
    summary:
      "[PREVIEW] Well-lit, ventilated classrooms arranged for focused teaching across school and PU levels.",
    description:
      "[PREVIEW] Replace with verified details about classroom capacity, ventilation, teaching aids, and campus layout once confirmed by the institution.",
    highlights: [
      "[PREVIEW] Dedicated spaces across confirmed academic wings.",
      "[PREVIEW] Practical seating layout for teacher-student engagement.",
    ],
    image: {
      src: "/images/facilities/classrooms-preview.svg",
      alt: "Preview illustration of academic classrooms — awaiting approved campus photo",
      width: 1200,
      height: 800,
      isPreview: true,
    },
    status: "published",
    displayOrder: 1,
    isPreview: true,
  },
  {
    id: "fac-library",
    slug: "library",
    title: "Library & Reading Space",
    category: "Academic Resources",
    summary:
      "[PREVIEW] Shared reading and reference resource supporting both school students and Pre-University learners.",
    description:
      "[PREVIEW] Include only verified collection details, borrowing policies, and reading room access hours approved by the institution.",
    highlights: [
      "[PREVIEW] Reference books and periodicals (verified count to be supplied later).",
      "[PREVIEW] Quiet reading environment for self-study.",
    ],
    image: {
      src: "/images/facilities/library-preview.svg",
      alt: "Preview illustration of library and reading room — awaiting approved campus photo",
      width: 1200,
      height: 800,
      isPreview: true,
    },
    status: "published",
    displayOrder: 2,
    isPreview: true,
  },
  {
    id: "fac-labs",
    slug: "laboratories",
    title: "Science & Computing Labs",
    category: "Practical Learning",
    summary:
      "[PREVIEW] Practical learning spaces listed strictly once confirmed by the institution.",
    description:
      "[PREVIEW] Confirm which exact laboratories exist (e.g., physics, chemistry, biology, computer lab) before publishing this facility.",
    highlights: [
      "[PREVIEW] Supervised hands-on sessions aligned with curriculum requirements.",
      "[PREVIEW] Safety guidelines and structured lab schedules.",
    ],
    image: {
      src: "/images/facilities/labs-preview.svg",
      alt: "Preview illustration of science and computing laboratories — awaiting approved campus photo",
      width: 1200,
      height: 800,
      isPreview: true,
    },
    status: "published",
    displayOrder: 3,
    isPreview: true,
  },
  {
    id: "fac-sports",
    slug: "sports-and-assembly",
    title: "Sports & Playground",
    category: "Student Life",
    summary:
      "[PREVIEW] Outdoor space supporting physical education, morning assemblies, and student athletics.",
    description:
      "[PREVIEW] Replace with verified playground dimensions, sports offered, and annual athletic meet details.",
    highlights: [
      "[PREVIEW] Structured physical education periods.",
      "[PREVIEW] Space for annual sports and group activities.",
    ],
    image: {
      src: "/images/facilities/sports-preview.svg",
      alt: "Preview illustration of campus sports ground — awaiting approved campus photo",
      width: 1200,
      height: 800,
      isPreview: true,
    },
    status: "published",
    displayOrder: 4,
    isPreview: true,
  },
  {
    id: "fac-cultural",
    slug: "auditorium-hall",
    title: "Assembly & Cultural Hall",
    category: "Events & Gatherings",
    summary:
      "[PREVIEW] Venue space for academic talks, parent meetings, and cultural celebrations.",
    description:
      "[PREVIEW] Replace with verified hall/stage availability and approved photographs.",
    highlights: [
      "[PREVIEW] Hosts institutional gatherings and student presentations.",
      "[PREVIEW] Accessible seating for parent-teacher interactions.",
    ],
    image: {
      src: "/images/facilities/cultural-preview.svg",
      alt: "Preview illustration of assembly and cultural hall — awaiting approved campus photo",
      width: 1200,
      height: 800,
      isPreview: true,
    },
    status: "published",
    displayOrder: 5,
    isPreview: true,
  },
];
