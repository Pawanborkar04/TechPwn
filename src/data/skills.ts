export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    subtitle: "Core languages used across backend, scripting, and UI work",
    skills: ["Java", "JavaScript", "Python"],
  },
  {
    id: "backend",
    title: "Backend",
    subtitle: "Server-side frameworks, APIs, and service architecture",
    skills: [
      "Core Java",
      "Spring Framework",
      "Spring Boot",
      "Microservices",
      "Flask",
      "REST API development",
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "Component-driven interfaces and modern web standards",
    skills: ["React", "HTML5", "CSS3", "JavaScript"],
  },
  {
    id: "databases",
    title: "Databases",
    subtitle: "Relational schema design, querying, and stored procedures",
    skills: ["MySQL", "PostgreSQL", "Oracle SQL", "PL/SQL"],
  },
  {
    id: "core-cs",
    title: "Core Computer Science",
    subtitle: "Foundational engineering principles and Java internals",
    skills: [
      "Object-Oriented Programming",
      "Data Structures and Algorithms",
      "Java Collections Framework",
      "Multithreading",
      "Exception Handling",
      "Java 8 Features",
    ],
  },
  {
    id: "tools",
    title: "Developer Tools",
    subtitle: "Version control, IDEs, and API testing workflow",
    skills: ["Git", "GitHub", "IntelliJ IDEA", "Eclipse", "Postman"],
  },
];
