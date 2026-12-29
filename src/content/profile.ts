export const SITE_URL = "https://passetti-cmd.github.io/erick-portfolio";

export const profile = {
  name: "Erick Passetti",
  role: "Software Engineer, Backend & Automation",
  location: "São Paulo, Brazil",
  email: "erickpassetti23@gmail.com",
  github: "https://github.com/Erick-Passetti",
  linkedin: "https://www.linkedin.com/in/erick-passetti",
  summary:
    "Backend engineer building resilient automation systems with Node.js, TypeScript and AWS.",
};

/*
 * CV downloads. Drop the PDFs at these paths inside public/ and the
 * "Download CV" buttons appear on the next build (see vite.config.ts).
 * If only the English file exists, the Portuguese site links to it too.
 */
export const cvFiles = {
  en: "cv/Erick-Passetti-CV-EN.pdf",
  pt: "cv/Erick-Passetti-CV-PT.pdf",
} as const;

// Shown right under the hero headline. Keep these in sync with the CV.
export type Metric = {
  label: string;
  /** Value before the work; omit for a plain figure. */
  before?: number;
  after: number;
  unit: string;
  approx?: boolean;
  /** Overrides the rendered figure (e.g. a range). */
  display?: string;
};

export const metrics: Metric[] = [
  // With no "before", `after` is only the number of segments in the bar.
  { label: "Insurance quotes generated every week", after: 6, unit: "", display: "1,000+" },
  { label: "Average quote runtime after a rebuild", before: 7, after: 3, unit: "min", approx: true },
  { label: "Monthly failure rate after the same rebuild", before: 35, after: 4, unit: "%", approx: true },
];

export const about = [
  "I build and operate automation-heavy backend systems in production with Node.js, TypeScript and Python.",
  "I like problems where the system I depend on keeps changing under me: third-party portals, flaky networks, moving selectors. My approach is to make failures visible first (logs, traces, metrics), then make them boring (retries, idempotency, clear runbooks).",
  "I lived and studied in Orlando, FL (2017–2019), and I use English professionally. I finished my degree in Systems Analysis and Development in December 2026.",
];

export type SkillGroup = { title: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend",
    skills: ["TypeScript", "JavaScript", "Python", "SQL", "Node.js", "FastAPI", "Flask", "REST APIs"],
  },
  {
    title: "Automation and AI",
    skills: ["Playwright", "Puppeteer", "Web scraping", "End-to-end testing", "Power Automate", "RAG", "OpenAI API", "AI agents"],
  },
  {
    title: "Cloud",
    skills: ["AWS ECS Fargate", "Lambda", "EC2", "S3", "IAM", "CloudWatch", "Docker", "GitHub Actions"],
  },
  {
    title: "Data",
    skills: ["MySQL", "PostgreSQL", "SQLite", "DynamoDB", "MongoDB", "pandas", "ETL", "Power BI"],
  },
];

export type ExperienceItem = {
  title: string;
  company: string;
  start: string;
  end: string;
  location: string;
  type: string;
  current?: boolean;
  summary?: string;
  highlights: string[];
};

export const experience: ExperienceItem[] = [
  {
    title: "Software Engineer",
    company: "Saúde Bliss",
    start: "Mar 2025",
    end: "Present",
    location: "São Paulo, remote",
    type: "Full-time",
    current: true,
    summary: "Automation for health insurance brokers.",
    highlights: [
      "Rebuilt a critical quoting robot overnight and validated it with 150+ test runs: average runtime went from ~7 to ~3 minutes and the monthly failure rate from ~35% to ~4%.",
      "Run production robots in TypeScript and Python that generate 1,000+ quotes a week on insurer portals.",
      "Built the broker registration system from scratch (5 robots, an API and MySQL on AWS). It syncs 2,500+ brokers every hour and saves about 15 minutes of manual work per broker.",
      "Built a health check that alerts on Slack and triggers a Claude agent, which opens a pull request with a proposed fix. Some of those fixes have already been approved.",
      "Gather requirements, run demos and resolve incidents directly with the quoting team and brokerages.",
      "Expanded the monitoring dashboard used by about 30 people, and walked three new senior engineers through the codebase.",
    ],
  },
  {
    title: "Data Analyst Intern",
    company: "SESI São Paulo",
    start: "Jan 2025",
    end: "Mar 2025",
    location: "São Paulo, on-site",
    type: "Internship",
    highlights: [
      "Built a tool with RAG and the OpenAI API that turns a spreadsheet into a finished report. The team still uses it as a template.",
      "Built SQL and Python ETL pipelines, Power BI dashboards and Power Automate flows.",
      "Cleaned and structured data with pandas, and some PySpark.",
    ],
  },
  {
    title: "IT Support & Infrastructure Analyst",
    company: "Preçolândia Comercial",
    start: "Sep 2023",
    end: "Aug 2024",
    location: "São Paulo, on-site",
    type: "Full-time",
    highlights: [
      "Supported ERP systems and networks.",
      "Automated routine tasks with PowerShell scripts.",
    ],
  },
];

export type EducationItem = {
  degree: string;
  field: string;
  institution: string;
  period: string;
  location?: string;
  status?: string;
  note: string;
};

export const education: EducationItem[] = [
  {
    degree: "Technology degree",
    field: "Systems Analysis and Development",
    institution: "Universidade São Judas Tadeu",
    period: "Jun 2024 – Dec 2026",
    note: "Software engineering fundamentals, backend development, databases and systems architecture.",
  },
  {
    degree: "Middle school",
    field: "General education",
    institution: "Bridgewater Middle School",
    period: "Feb 2017 – Feb 2019",
    location: "Orlando, FL, USA",
    note: "Two years of school in the US.",
  },
];

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  skills: string[];
};

export const certifications: Certification[] = [
  {
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "In progress",
    skills: ["AWS", "Cloud"],
  },
  {
    title: "Google IT Automation with Python",
    issuer: "Google",
    date: "2026",
    skills: ["Python", "Automation"],
  },
  {
    title: "IBM Full Stack Software Developer",
    issuer: "IBM",
    date: "2025",
    skills: ["Node.js", "SQL", "DevOps", "Cloud"],
  },
  {
    title: "CS50’s Introduction to Artificial Intelligence with Python",
    issuer: "HarvardX",
    date: "2024",
    skills: ["Python", "Machine learning", "AI"],
  },
];
