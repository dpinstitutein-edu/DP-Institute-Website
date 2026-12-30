/**
 * Single source of truth for all institute facts.
 * Every value marked SAMPLE is placeholder content and must be replaced with
 * verified DP Institute information before launch (see docs/15_OPEN_DECISIONS.md).
 */

export const site = {
  name: "DP Institute",
  legalName: "DP Institute",
  tagline: "Structured learning, honest guidance, steady progress.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.dpinstitute.example",
  locale: "en_IN",
  language: "en-IN",
  description:
    "DP Institute offers structured academic programs, experienced faculty and personal doubt support for school and competitive-exam learners. Explore courses, meet the faculty and enquire about admission.",
  // SAMPLE contact details — replace with verified information.
  contact: {
    phone: "+91 00000 00000",
    phoneHref: "tel:+910000000000",
    whatsappHref: "https://wa.me/910000000000",
    email: "info@dpinstitute.example",
    hours: "Monday to Saturday, 9:00 AM – 7:00 PM",
    address: {
      street: "Institute Address Line 1",
      locality: "City",
      region: "State",
      postalCode: "000000",
      country: "IN",
    },
    mapHref: "https://maps.google.com/?q=DP+Institute",
  },
  social: [] as { label: string; href: string }[],
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Faculty", href: "/faculty" },
  { label: "Results", href: "/results" },
  { label: "Admissions", href: "/admissions" },
  { label: "Contact", href: "/contact" },
] as const;

export type Course = {
  slug: string;
  title: string;
  category: string;
  level: string;
  audience: string;
  summary: string;
  overview: string;
  subjects: string[];
  format: string;
  eligibility: string;
  highlights: string[];
  faqs: { q: string; a: string }[];
};

// SAMPLE catalogue — replace with the institute's verified programs.
export const courses: Course[] = [
  {
    slug: "foundation-program",
    title: "Foundation Program",
    category: "School",
    level: "Middle school",
    audience: "Students building core skills in mathematics and science.",
    summary:
      "Concept-first classes that build a strong base in mathematics and science before the senior years.",
    overview:
      "The Foundation Program focuses on understanding concepts rather than memorising steps. Regular practice, short assessments and feedback help students grow in confidence.",
    subjects: ["Mathematics", "Science", "English communication"],
    format: "Classroom batches with weekly practice and review",
    eligibility: "Students of the relevant school classes. Exact classes to be confirmed by the institute.",
    highlights: [
      "Concept-first teaching",
      "Weekly practice sets",
      "Periodic progress review with parents",
    ],
    faqs: [
      {
        q: "Who is the Foundation Program for?",
        a: "It is designed for middle-school students who want to strengthen their understanding of mathematics and science.",
      },
      {
        q: "How is student progress tracked?",
        a: "Through regular practice sets and short assessments, followed by feedback to students and parents.",
      },
    ],
  },
  {
    slug: "board-exam-preparation",
    title: "Board Exam Preparation",
    category: "School",
    level: "Secondary & senior secondary",
    audience: "Students preparing for school board examinations.",
    summary:
      "Syllabus-aligned teaching, revision plans and practice papers for board examination preparation.",
    overview:
      "This program follows the board syllabus, with chapter-wise teaching, revision cycles and timed practice so students approach exams prepared and calm.",
    subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "Commerce subjects"],
    format: "Classroom batches with revision cycles and mock papers",
    eligibility: "Students appearing for board examinations. Boards and classes to be confirmed by the institute.",
    highlights: [
      "Syllabus-aligned lessons",
      "Revision cycles and mock papers",
      "Doubt-clearing sessions",
    ],
    faqs: [
      {
        q: "Does the program include mock tests?",
        a: "Timed practice papers and mock tests are part of the revision phase.",
      },
      {
        q: "Are doubt sessions available?",
        a: "Yes, doubt-clearing sessions are planned alongside regular classes. Timings are confirmed by the institute.",
      },
    ],
  },
  {
    slug: "competitive-exam-preparation",
    title: "Competitive Exam Preparation",
    category: "Competitive exams",
    level: "Senior secondary & above",
    audience: "Aspirants preparing for entrance and competitive examinations.",
    summary:
      "Structured preparation with problem-solving practice, test series and performance analysis.",
    overview:
      "A disciplined plan covering concept building, problem solving and exam strategy, with regular tests and analysis to show students where to improve.",
    subjects: ["Mathematics", "Physics", "Chemistry", "Reasoning and aptitude"],
    format: "Classroom batches with test series and analysis",
    eligibility: "Eligibility depends on the target exam. To be confirmed by the institute.",
    highlights: [
      "Planned syllabus coverage",
      "Test series with analysis",
      "Mentor guidance on strategy",
    ],
    faqs: [
      {
        q: "Which exams does this program cover?",
        a: "The exact exams are confirmed by the institute and listed during admission counselling.",
      },
      {
        q: "How do tests help?",
        a: "Regular tests with analysis help students find weak areas and improve speed and accuracy.",
      },
    ],
  },
  {
    slug: "doubt-and-revision-classes",
    title: "Doubt & Revision Classes",
    category: "Support",
    level: "All levels",
    audience: "Students who need extra clarity or last-mile revision.",
    summary:
      "Short, focused sessions to resolve doubts and revise key topics before tests and exams.",
    overview:
      "Targeted sessions for students who want to clarify specific topics or revise efficiently. Topics are chosen with the student's teacher.",
    subjects: ["Subject-specific doubt clearing", "Chapter revision"],
    format: "Small-group sessions",
    eligibility: "Open to students at the relevant levels. To be confirmed by the institute.",
    highlights: ["Small groups", "Topic-wise focus", "Flexible scheduling"],
    faqs: [
      {
        q: "Can I join only for doubt clearing?",
        a: "Availability and eligibility are confirmed by the institute. Please send an enquiry to check.",
      },
    ],
  },
];

export type Faculty = {
  slug: string;
  name: string;
  role: string;
  subjects: string[];
  bio: string;
};

// SAMPLE faculty — replace with approved profiles, qualifications and photos.
export const faculty: Faculty[] = [
  {
    slug: "faculty-profile-1",
    name: "Faculty Name",
    role: "Senior Faculty — Mathematics",
    subjects: ["Mathematics"],
    bio: "Profile to be provided by DP Institute, including qualifications and teaching experience.",
  },
  {
    slug: "faculty-profile-2",
    name: "Faculty Name",
    role: "Senior Faculty — Science",
    subjects: ["Physics", "Chemistry"],
    bio: "Profile to be provided by DP Institute, including qualifications and teaching experience.",
  },
  {
    slug: "faculty-profile-3",
    name: "Faculty Name",
    role: "Faculty — Biology",
    subjects: ["Biology"],
    bio: "Profile to be provided by DP Institute, including qualifications and teaching experience.",
  },
];

export type Faq = { q: string; a: string; category: string };

// AEO: concise, direct answers (40–60 words) suited to featured snippets and AI answers.
export const faqs: Faq[] = [
  {
    category: "General",
    q: "What is DP Institute?",
    a: "DP Institute is an education institute that offers structured academic programs, experienced faculty and personal doubt support for school and competitive-exam learners. Students and parents can explore courses online and send an admission enquiry.",
  },
  {
    category: "Courses",
    q: "Which programs does DP Institute offer?",
    a: "DP Institute offers a Foundation Program, Board Exam Preparation, Competitive Exam Preparation and Doubt & Revision Classes. The institute confirms the exact classes, subjects and batches during admission counselling.",
  },
  {
    category: "Admissions",
    q: "How do I enquire about admission at DP Institute?",
    a: "Fill in the enquiry form on the Admissions page, call the institute, or message on WhatsApp. The team will share program details, eligibility and the next steps for joining.",
  },
  {
    category: "Admissions",
    q: "Who can enrol at DP Institute?",
    a: "Eligibility depends on the program. Each course page lists the intended audience, and the institute confirms eligibility and prerequisites when you enquire.",
  },
  {
    category: "Courses",
    q: "What is the class format?",
    a: "Programs run as classroom batches with regular practice, assessments and doubt support. The format and schedule of each batch are confirmed by the institute.",
  },
  {
    category: "Fees",
    q: "How can I find out the fees?",
    a: "Fee details are shared by the institute during admission counselling, because fees depend on the program and batch. Send an enquiry or call the institute to get current information.",
  },
  {
    category: "Support",
    q: "Is doubt-clearing support available?",
    a: "Yes. Doubt-clearing and revision sessions are part of the learning approach, so students can resolve questions with their teachers. Timings are confirmed by the institute.",
  },
  {
    category: "Contact",
    q: "How can I contact DP Institute?",
    a: "You can call, message on WhatsApp, email, or visit the institute during working hours. Contact details and a map link are on the Contact page.",
  },
];

export const approach = [
  {
    title: "Concept first",
    text: "Lessons start with why a method works, so students can apply it to unfamiliar questions.",
  },
  {
    title: "Regular practice",
    text: "Graded practice after every topic builds speed, accuracy and confidence.",
  },
  {
    title: "Doubt support",
    text: "Students get time with teachers to resolve doubts instead of carrying them forward.",
  },
  {
    title: "Honest assessment",
    text: "Periodic tests and feedback show students and parents where to focus next.",
  },
];

export const admissionSteps = [
  {
    title: "Send an enquiry",
    text: "Share your name, phone number and the program you are interested in.",
  },
  {
    title: "Talk to the team",
    text: "The institute explains programs, eligibility, schedule and fees.",
  },
  {
    title: "Choose a program",
    text: "Select the course and batch that fit the student's goals.",
  },
  {
    title: "Complete admission",
    text: "Submit the required details and confirm your seat with the institute.",
  },
];

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}
