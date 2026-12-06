export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location?: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  highlight: string;
  verificationUrl: string;
  verificationLabel: string;
  category: "Achievement" | "Certificate";
}

export interface EngineeringPrinciple {
  title: string;
  description: string;
}

export interface ArchitectureLayer {
  id: string;
  name: string;
  role: string;
  examples: string[];
}

/**
 * Replace YOUR_GOOGLE_DRIVE_FILE_ID with the File ID from your publicly shared
 * Google Drive PDF ("Anyone with the link" -> Viewer):
 * https://drive.google.com/file/d/<FILE_ID>/view?usp=sharing
 */
export const GOOGLE_DRIVE_RESUME_FILE_ID: string = "1qXZIMTwF5RPzeOkZfqwPTO7Kg8Ct0-qa";

export const PORTFOLIO_DATA = {
  name: "Pavan Borkar",
  initials: "PB",
  title: "Java Full Stack Developer",
  specialization: "Java · Spring Boot · React · SQL",
  location: "Maharashtra, India",
  email: "pavanborkar04@gmail.com",
  phone: "+91-9518525381",
  resumeDownloadUrl: `https://drive.google.com/uc?export=download&id=${GOOGLE_DRIVE_RESUME_FILE_ID}`,
  resumePreviewUrl: `https://drive.google.com/file/d/${GOOGLE_DRIVE_RESUME_FILE_ID}/preview`,
  heroIntro:
    "Computer Science graduate focused on building reliable backend services, clean REST APIs, and structured full-stack web applications with Java, Spring Boot, React, and relational databases.",
  aboutParagraphs: [
    "I am a Computer Science graduate (BCS, Devgiri College, 2023–2026) with a strong foundation in Java, Core Spring, Spring Boot, JavaScript, React, SQL, and modern web development.",
    "My primary engineering interest lies in designing reliable backend applications, well-structured REST APIs, maintainable software architecture, and end-to-end full-stack solutions grounded in core computer science fundamentals.",
  ],
  aboutHighlights: [
    {
      label: "Primary Stack",
      value: "Java, Spring Boot, React, SQL",
    },
    {
      label: "Degree",
      value: "BCS (2023–2026) · CGPA 7.9",
    },
    {
      label: "Recognition",
      value: "HackerRank Java 5-Star",
    },
  ],
  socials: {
    github: {
      label: "GitHub",
      href: "https://github.com/Pawanborkar04",
      handle: "github.com/Pawanborkar04",
    } satisfies SocialLink,
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/pawan-borkar-2906a0310",
      handle: "linkedin.com/in/pawan-borkar-2906a0310",
    } satisfies SocialLink,
    hackerrank: {
      label: "HackerRank",
      href: "https://www.hackerrank.com/profile/pavanborkar04",
      handle: "hackerrank.com/profile/pavanborkar04",
    } satisfies SocialLink,
  },
  education: [
    {
      degree: "Bachelor of Computer Science (BCS)",
      institution: "Devgiri College",
      location: "Chhatrapati Sambhajinagar",
      period: "2023–2026",
      scoreLabel: "CGPA",
      scoreValue: "7.9",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Dnyasagar Junior College",
      period: "2021–2022",
      scoreLabel: "Percentage",
      scoreValue: "78.67%",
    },
  ] satisfies EducationItem[],
  certifications: [
    {
      id: "hackerrank-java",
      issuer: "HackerRank",
      title: "Java — 5 Stars",
      highlight: "5-Star Gold Badge in Java problem solving and core language proficiency",
      verificationUrl: "https://www.hackerrank.com/profile/pavanborkar04",
      verificationLabel: "View HackerRank Profile",
      category: "Achievement",
    },
    {
      id: "gfg-fullstack",
      issuer: "GeeksforGeeks",
      title: "Full Stack Developer Certificate",
      highlight: "Verified completion of Full Stack Web Development curriculum",
      verificationUrl:
        "https://media.geeksforgeeks.org/courses/certificates/3c112a08ab955e61c3f02fc86c92b40e.pdf",
      verificationLabel: "Verify Certificate PDF",
      category: "Certificate",
    },
    {
      id: "gfg-java",
      issuer: "GeeksforGeeks",
      title: "Java Developer Certificate",
      highlight: "Verified completion of Java Development curriculum",
      verificationUrl:
        "https://media.geeksforgeeks.org/courses/certificates/eecf4ff05380e24b79ebe2a0930fc86d.pdf",
      verificationLabel: "Verify Certificate PDF",
      category: "Certificate",
    },
  ] satisfies CertificationItem[],
  engineeringPrinciples: [
    {
      title: "Clean Code",
      description:
        "Readable naming, small single-purpose functions, and consistent formatting that minimize cognitive overhead.",
    },
    {
      title: "Separation of Concerns",
      description:
        "Clear boundaries between presentation, transport, business rules, and persistence logic.",
    },
    {
      title: "Reusable Components",
      description:
        "Composable UI primitives and modular backend utilities designed to avoid duplicated logic.",
    },
    {
      title: "REST API Design",
      description:
        "Predictable resource routes, appropriate HTTP status codes, and structured request/response payloads.",
    },
    {
      title: "Database Design",
      description:
        "Normalized relational schemas, explicit constraints, and reliable SQL/PL-SQL query patterns.",
    },
    {
      title: "Exception Handling",
      description:
        "Graceful error boundaries, meaningful validation feedback, and centralized failure handling.",
    },
    {
      title: "Maintainability",
      description:
        "Type-safe contracts, centralized configuration, and decoupled modules that welcome iteration.",
    },
    {
      title: "Version Control",
      description:
        "Atomic Git commits, clean branching workflows, and traceable change history on GitHub.",
    },
    {
      title: "Testing & Debugging",
      description:
        "API verification via Postman, systematic root-cause tracing, and edge-case validation.",
    },
  ] satisfies EngineeringPrinciple[],
  referenceArchitecture: [
    {
      id: "react-frontend",
      name: "React Frontend",
      role: "Client UI & State Management",
      examples: ["Component Hierarchy", "Form Validation", "API Client"],
    },
    {
      id: "rest-api",
      name: "REST API",
      role: "HTTP / JSON Contract Boundary",
      examples: ["Resource Endpoints", "Status Codes", "Request DTOs"],
    },
    {
      id: "spring-boot",
      name: "Spring Boot Backend",
      role: "Controller & Application Wiring",
      examples: ["Routing", "Input Validation", "Exception Advice"],
    },
    {
      id: "service-layer",
      name: "Service Layer",
      role: "Core Business Logic & Transactions",
      examples: ["Domain Rules", "Transaction Boundaries", "Orchestration"],
    },
    {
      id: "repository-layer",
      name: "Repository Layer",
      role: "Data Access Abstraction",
      examples: ["Query Execution", "Entity Mapping", "Persistence"],
    },
    {
      id: "database",
      name: "MySQL / PostgreSQL",
      role: "Relational Data Store",
      examples: ["Normalized Tables", "Indexes & Keys", "SQL / PL-SQL"],
    },
  ] satisfies ArchitectureLayer[],
} as const;
