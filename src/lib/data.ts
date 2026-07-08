// ============================================================================
// SITE DATA — single source of truth.
// Edit this file to update content anywhere on the site. Nothing below
// touches markup, so this is safe to change without breaking layout.
// ============================================================================

export const personal = {
  name: "Subashchandra",
  initials: "SC",
  title: "Java Backend Developer",
  subtitles: [
    "Java Backend Developer",
    "Spring Boot Developer",
    "Full Stack Developer",
  ],
  location: "Erode, Tamil Nadu, India",
  email: "subhas9087@gmail.com",
  phone: "+91-9087858821",
  githubUsername: "subhaschand",
  socials: {
    github: "https://github.com/subhaschand",
    linkedin: "https://www.linkedin.com/in/subashchandra-tech-enthusiast/",
    leetcode: "https://leetcode.com/u/subhas9087/",
    email: "mailto:subhas9087@gmail.com",
    hackerrank:"https://www.hackerrank.com/profile/subhas9087",
  },
  // TODO: Replace with your own professional headshot.
  // Recommended: square image, at least 500x500px, saved to /public/profile.jpg
  // Then update the `photo` value below to "/profile.jpg"
  photo: "/profilee.jpg",
};

export const about = {
  heading: "About Me",
  paragraphs: [
    "I'm a Java backend developer who likes making systems behave predictably under pressure — clean REST contracts, sensible schemas, and services that are easy to reason about six months later.",
    "My day-to-day toolkit is Java and Spring Boot on the server, React when I need to ship the interface myself, and MySQL or MongoDB depending on how the data actually wants to be shaped. I care about object-oriented design, data structures, and low-level system design (LLD) because they're the difference between code that works today and code that still works after the third feature request.",
    "I'm continuously learning — new frameworks, new problem sets, new ways to make software more reliable — and I enjoy the process of turning a rough idea into something people can actually use.",
  ],
  highlights: [
    { label: "Java Development", detail: "OOP, Collections, strong fundamentals" },
    { label: "Spring Boot", detail: "REST APIs, service layers, validation" },
    { label: "React", detail: "Dashboards, role-based UI" },
    { label: "REST APIs", detail: "Design, pagination, sorting" },
    { label: "MySQL & MongoDB", detail: "Relational + document modeling" },
    { label: "System Design (LLD)", detail: "Class design, patterns, tradeoffs" },
    { label: "Data Structures & Algorithms", detail: "Problem solving, complexity" },
    { label: "Hibernate / JPA", detail: "ORM, entity relationships" },
  ],
};

export type SkillLevel = number; // 0-100, used for animated skill bars

export const skillGroups: {
  category: string;
  icon: string; // lucide icon name, resolved in component
  skills: { name: string; level: SkillLevel }[];
}[] = [
  {
    category: "Programming Languages",
    icon: "Code2",
    skills: [
      { name: "Java", level: 90 },
      { name: "SQL", level: 82 },
      { name: "JavaScript", level: 80 },
    ],
  },
  {
    category: "Frameworks",
    icon: "Layers",
    skills: [
      { name: "Spring Boot", level: 88 },
      { name: "React", level: 85 },
    ],
  },
  {
    category: "Databases",
    icon: "Database",
    skills: [
      { name: "MySQL", level: 85 },
      { name: "MongoDB", level: 80 },
    ],
  },
  {
    category: "Developer Tools",
    icon: "Terminal",
    skills: [
      { name: "Git & GitHub", level: 90},
      { name: "Postman", level: 95 },
      { name: "IntelliJ IDEA", level: 95 },
    ],
  },
  {
    category: "Core Skills",
    icon: "Brain",
    skills: [
      { name: "Object-Oriented Programming", level: 90 },
      { name: "Collections", level: 85 },
      { name: "REST APIs", level: 95 },
      { name: "Hibernate JPA", level: 85 },
      { name: "System Design (LLD)", level: 75 },
      { name: "Data Structures & Algorithms", level: 90 },
    ],
  },
];

export const techStack = [
  { name: "Java", icon: "SiOpenjdk" },
  { name: "Spring Boot", icon: "SiSpringboot" },
  { name: "React", icon: "SiReact" },
  { name: "MySQL", icon: "SiMysql" },
  { name: "MongoDB", icon: "SiMongodb" },
  { name: "JavaScript", icon: "SiJavascript" },
  { name: "Git", icon: "SiGit" },
  { name: "GitHub", icon: "SiGithub" },
  { name: "Postman", icon: "SiPostman" },
  { name: "IntelliJ IDEA", icon: "SiIntellijidea" },
  { name: "Hibernate", icon: "SiHibernate" },
  { name: "Next.js", icon: "SiNextdotjs" },
];

export const projects = [
  {
    slug: "skgdp",
    name: "Student Knowledge Gap Detection Platform",
    tagline: "An intelligent learning platform that finds what you don't know yet.",
    date: "Feb 2026",
    description:
      "A full-stack learning platform that identifies individual student knowledge gaps from assessment data and recommends a personalized path forward — built with role-based dashboards for students, faculty, and admins.",
    stack: ["Java", "Spring Boot", "React", "MySQL", "Hibernate JPA"],
    features: [
      "Knowledge gap detection from assessment results",
      "Personalized course & topic recommendations",
      "Student, Faculty, and Admin dashboards with role-based access",
      "Interactive MCQ practice module",
      "REST APIs for assessments, courses, and recommendations",
    ],
    // TODO: Replace with your actual repository URL once published, e.g.
    // "https://github.com/subhaschand/skgdp"
    githubUrl: "https://github.com/subhaschand/SKGDS-project",
    liveUrl: null as string | null,
    featured: true,
  },
  {
    slug: "blog-api",
    name: "Blog Application REST API",
    tagline: "A clean, reusable REST API for a full-featured blogging platform.",
    date: "Aug 2025",
    description:
      "A CRUD-complete REST API for posts, comments, and categories, with pagination and sorting for large datasets and Bean Validation for secure, well-formed input — built around a reusable service-layer architecture.",
    stack: ["Java", "Spring Boot", "MongoDB"],
    features: [
      "CRUD APIs for posts, comments, categories",
      "Pagination & sorting for large datasets",
      "Bean Validation for secure data entry",
      "Clean, layered architecture with reusable services",
    ],
    // TODO: Replace with your actual repository URL once published, e.g.
    // "https://github.com/subhaschand/blog-application-api"
    githubUrl: null as string | null,
    liveUrl: null as string | null,
    featured: true,
  },
];

export const certifications = [
  {
    name: "Software Engineering Job Simulation",
    issuer: "JPMorgan Chase & Co.",
    detail: "Enhanced skills in Java backend systems and analyzing data feeds.",
    icon: "ShieldCheck",
  },
  {
    name: "Data Analyst Job Simulation",
    issuer: "Tata Group",
    detail: "Completed practical tasks in data visualization and reporting.",
    icon: "BarChart3",
  },
];

export const achievements = [
  {
    title: "Intellimobility Competition — Finalist",
    org: "ARAI, Pune",
    detail: "Recognized for innovative problem-solving in a national technical event.",
    icon: "Trophy",
    kind: "static" as const,
  },
  {
    title: "LeetCode",
    org: "Problem Solving",
    // TODO: These are placeholder stats. Replace with your real LeetCode numbers,
    // or wire this card up to the LeetCode Stats API (see CodingProfiles component).
    detail: "Solving Data Structures & Algorithms problems consistently.",
    icon: "Flame",
    kind: "placeholder" as const,
    stats: [
      { label: "Problems Solved", value: "550+" },
      { label: "Rating", value: "4" },
    ],
  },
  {
    title: "HackerRank",
    org: "Problem Solving",
    // TODO: These are placeholder stats. Replace with your real HackerRank badges/stats.
    detail: "Actively practicing algorithmic problem solving.",
    icon: "Award",
    kind: "placeholder" as const,
    stats: [
      { label: "Badges", value: "5" },
      { label: "Stars", value: "4.5" },
    ],
  },
];

export const education = [
  {
    degree: "B.E. Computer Science and Design",
    institution: "Bannari Amman Institute of Technology",
    cgpa: "8.28 / 10",
    period: "Expected Graduation: 2027",
  },
];

export const codingProfiles = [
  {
    name: "GitHub",
    description: "Code, commits, and everything I've shipped or am shipping.",
    url: personal.socials.github,
    icon: "SiGithub",
  },
  {
    name: "LinkedIn",
    description: "Professional background, experience, and network.",
    url: personal.socials.linkedin,
    icon: "SiLinkedin",
  },
  {
    name: "LeetCode",
    description: "Data structures & algorithms practice and problem solving.",
    url: personal.socials.leetcode,
    icon: "SiLeetcode",
  },
  {
    name: "HackerRank",
    // TODO: Add your HackerRank profile URL below once available.
    description: "Algorithmic problem solving and skill certifications.",
    url: personal.socials.hackerrank,
    icon: "SiHackerrank",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "GitHub", href: "#github" },
  { label: "Achievements", href: "#achievements" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const siteConfig = {
  url: "https://subashchandra-portfolio.vercel.app/", // TODO: replace with your real deployed domain
  title: "Subashchandra — Java Backend Developer",
  description:
    "Portfolio of Subashchandra, a Java backend developer specializing in Spring Boot, REST APIs, and full-stack web development with React, MySQL, and MongoDB.",
  keywords: [
    "Subashchandra",
    "Java Developer",
    "Spring Boot Developer",
    "Full Stack Developer",
    "Backend Developer Portfolio",
    "React Developer",
  ],
};
