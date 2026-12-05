export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  status: "verified" | "placeholder";
  statusLabel: string;
  summary: string;
  problemStatement: string;
  technicalApproach: string;
  architectureOverview: string[];
  engineeringChallenges: string[];
  implementedCapabilities: string[];
  techStack: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  verificationNote?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "phishguard",
    title: "PhishGuard",
    subtitle: "Phishing Detection System",
    status: "verified",
    statusLabel: "Primary Project · GitHub Available",
    summary:
      "A web-based phishing detection system designed to help users identify potentially malicious URLs and content before interacting with them.",
    problemStatement:
      "Users frequently encounter deceptive URLs and suspicious web content without a straightforward workflow to inspect links, log findings, and review prior threat reports before clicking.",
    technicalApproach:
      "Built a web application backed by Python and Flask for request handling and detection logic, paired with a MySQL database to persist scan records, security reports, and threat tracking data behind an HTML5, CSS3, and JavaScript interface.",
    architectureOverview: [
      "Client Interface (HTML5 / CSS3 / JavaScript) submits URLs and content for evaluation and renders scan results.",
      "Flask Backend processes detection requests, coordinates analysis logic, and serves security report views.",
      "MySQL Persistence stores scan history, threat tracking entries, and generated security report records.",
    ],
    engineeringChallenges: [
      "Structuring detection logic cleanly inside Flask routes so analysis, persistence, and response formatting stay maintainable.",
      "Designing relational MySQL tables to keep scan history and threat tracking records consistent across repeated user queries.",
      "Providing clear, actionable security report feedback to users without exposing raw server errors.",
    ],
    implementedCapabilities: [
      "Backend detection logic using Flask",
      "Database integration with MySQL",
      "Scan history management",
      "Security report functionality",
      "Threat tracking and analysis",
    ],
    techStack: ["Python", "Flask", "HTML5", "CSS3", "JavaScript", "MySQL"],
    githubUrl: "https://github.com/Pawanborkar04/Phishing-Detection-System",
  },
  {
    id: "railway-reservation",
    title: "Railway Reservation System",
    subtitle: "Repository & Technical Verification Pending",
    status: "placeholder",
    statusLabel: "Pending Repository Verification",
    summary:
      "Listed in portfolio profile. Technical implementation details, architecture notes, and repository link are intentionally withheld as placeholders until the source repository is verified.",
    problemStatement:
      "Placeholder — Problem statement and domain scope will be documented directly from the verified project repository.",
    technicalApproach:
      "Placeholder — Implementation approach, backend/database design, and API details are pending source code verification rather than inferred.",
    architectureOverview: [
      "Placeholder — Architecture layers and module breakdown pending repository link verification.",
    ],
    engineeringChallenges: [
      "Placeholder — Engineering trade-offs and constraints will be added once source files are reviewed.",
    ],
    implementedCapabilities: [
      "Source code and repository link pending verification",
    ],
    techStack: ["Pending Verification"],
    verificationNote:
      "Placeholder entry: repository URL and technical stack are omitted until verified against source code.",
  },
];
