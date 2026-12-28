import type { AcademicLevel } from "@/types/content";

export const academicLevelsData: AcademicLevel[] = [
  {
    id: "primary",
    slug: "primary",
    sortOrder: 1,
    enabled: true,
    isPreUniversity: false,
    gradeRange: "[PREVIEW] Classes to be confirmed",
    title: "Primary School",
    shortTitle: "Primary",
    summary:
      "[PREVIEW] Foundational literacy, numeracy, curiosity, and structured daily habits. Exact class range to be confirmed by the institution.",
    overview: [
      "[PREVIEW] This section outlines the primary schooling stage. Actual classes offered (for example, whether foundational/primary begins at Class 1 or includes pre-primary sections) will be updated strictly from verified records.",
      "[PREVIEW] Describe medium of instruction, foundational reading/numeracy focus, and parent communication practices once approved.",
    ],
    curriculumHighlights: [
      "[PREVIEW] Core language, mathematics, and environmental awareness framework (pending board confirmation).",
      "[PREVIEW] Guided reading, storytelling, and activity-based concept reinforcement.",
      "[PREVIEW] Regular formative feedback shared with parents.",
    ],
    activities: [
      "[PREVIEW] Art, music, and creative expression sessions.",
      "[PREVIEW] Age-appropriate outdoor play and movement.",
      "[PREVIEW] Morning assembly and group participation.",
    ],
    image: {
      src: "/images/facilities/classrooms-preview.svg",
      alt: "Preview illustration representing Primary School classrooms",
      width: 1200,
      height: 800,
      isPreview: true,
    },
    isPreview: true,
  },
  {
    id: "middle",
    slug: "middle",
    sortOrder: 2,
    enabled: true,
    isPreUniversity: false,
    gradeRange: "[PREVIEW] Classes to be confirmed",
    title: "Middle School",
    shortTitle: "Middle",
    summary:
      "[PREVIEW] Strengthening subject comprehension, study discipline, and analytical thinking as learners prepare for high school.",
    overview: [
      "[PREVIEW] Replace this summary with the verified class range, curriculum structure, and teaching approach for Middle School.",
      "[PREVIEW] Emphasize smooth transition from foundational topics into structured subject departments.",
    ],
    curriculumHighlights: [
      "[PREVIEW] Structured progression in languages, mathematics, science, and social studies.",
      "[PREVIEW] Project-based inquiry and notebook discipline.",
      "[PREVIEW] Periodic assessments aligned with confirmed curriculum guidelines.",
    ],
    activities: [
      "[PREVIEW] Reading club and library hours.",
      "[PREVIEW] Science and cultural project exhibitions.",
      "[PREVIEW] Physical education and team sports.",
    ],
    image: {
      src: "/images/facilities/library-preview.svg",
      alt: "Preview illustration representing Middle School learning and library resources",
      width: 1200,
      height: 800,
      isPreview: true,
    },
    isPreview: true,
  },
  {
    id: "secondary",
    slug: "secondary",
    sortOrder: 3,
    enabled: true,
    isPreUniversity: false,
    gradeRange: "[PREVIEW] High School (Classes to be confirmed)",
    title: "Secondary School",
    shortTitle: "Secondary",
    summary:
      "[PREVIEW] Focused board preparation, conceptual depth, and guidance supporting a smooth transition into 1st and 2nd PUC.",
    overview: [
      "[PREVIEW] Replace with verified secondary class range, recognized examination board, and academic support initiatives.",
      "[PREVIEW] Highlight continuity with the institution's own Pre-University (1st & 2nd PUC) wing.",
    ],
    curriculumHighlights: [
      "[PREVIEW] Core subject mastery and structured revision schedules.",
      "[PREVIEW] Practical laboratory exposure where applicable.",
      "[PREVIEW] Academic mentoring and stream awareness before Pre-University entry.",
    ],
    activities: [
      "[PREVIEW] Inter-school academic, literary, and cultural participation (verified items only).",
      "[PREVIEW] Athletics and organized sports practice.",
      "[PREVIEW] Leadership and community service initiatives.",
    ],
    image: {
      src: "/images/facilities/labs-preview.svg",
      alt: "Preview illustration representing Secondary School academic laboratories",
      width: 1200,
      height: 800,
      isPreview: true,
    },
    isPreview: true,
  },
  {
    id: "pre-university",
    slug: "pre-university",
    sortOrder: 4,
    enabled: true,
    isPreUniversity: true,
    gradeRange: "1st PUC & 2nd PUC (Classes 11–12)",
    title: "Pre-University (PU College)",
    shortTitle: "PUC (11–12)",
    summary:
      "Pre-University education (1st and 2nd PUC, corresponding to Classes 11 and 12) delivered as an integral part of Shri Renuka Vidya Peetha — under the same brand, campus, and admissions office.",
    overview: [
      "[PREVIEW] In Karnataka, Pre-University (PU) comprises 1st PUC (Class 11) and 2nd PUC (Class 12). Here, PUC operates under the same unified institution, leadership, facilities, and admissions journey as our school.",
      "[PREVIEW] Only streams and subject combinations formally approved and offered by the institution will be listed below prior to launch.",
    ],
    curriculumHighlights: [
      "[PREVIEW] Unified academic timetable and faculty mentoring across 1st and 2nd PUC.",
      "[PREVIEW] Verified board affiliation, language options, and assessment pattern to be confirmed.",
      "[PREVIEW] Structured guidance for higher education pathways.",
    ],
    activities: [
      "[PREVIEW] Subject seminars, study workshops, and peer mentoring.",
      "[PREVIEW] Cultural, literary, and sports participation alongside school events.",
      "[PREVIEW] Career awareness interactions (verified schedule only).",
    ],
    combinations: [
      {
        id: "puc-comb-preview-1",
        code: "PENDING-1",
        name: "[PREVIEW] Stream / Subject Combination A",
        subjects: [
          "[PREVIEW] Confirmed core subjects pending institution approval",
          "[PREVIEW] Language options to be confirmed",
        ],
        eligibility: "[PREVIEW] SSLC / Class 10 pass criteria per confirmed board rules.",
        description:
          "[PREVIEW] Placeholder slot only. Do not treat as a confirmed Science, Commerce, or Arts offering until approved by the institution.",
        isPreview: true,
      },
      {
        id: "puc-comb-preview-2",
        code: "PENDING-2",
        name: "[PREVIEW] Stream / Subject Combination B",
        subjects: [
          "[PREVIEW] Confirmed core subjects pending institution approval",
          "[PREVIEW] Language options to be confirmed",
        ],
        eligibility: "[PREVIEW] SSLC / Class 10 pass criteria per confirmed board rules.",
        description:
          "[PREVIEW] Additional approved combinations can be added here — or removed entirely if only one stream is offered.",
        isPreview: true,
      },
    ],
    image: {
      src: "/images/campus/hero-preview.svg",
      alt: "Preview illustration representing the Pre-University wing of Shri Renuka Vidya Peetha",
      width: 1200,
      height: 800,
      isPreview: true,
    },
    isPreview: true,
  },
];
