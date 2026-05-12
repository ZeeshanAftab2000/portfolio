// ============================================================
//  PORTFOLIO THEME CONFIGURATION
//  Edit this file to change colors, fonts, links, and content
// ============================================================

export const OWNER = {
  name: "Waleed Ahmad",
  title: "Backend-Focused Full Stack Developer",
  tagline: "I build scalable backend systems and AI-integrated applications.",
  bio: "Specializing in Spring Boot microservices, intelligent automation, and full-stack platforms that handle real engineering challenges at scale.",
  email: "waleed.ahmad2005@outlook.com",       // ← your real email address
  resumeUrl: "",                      // ← paste your Google Drive / Notion / Dropbox URL here
  links: {
    github: { label: "waleedahmad", url: "https://github.com/waleedahmad6199" },
    linkedin: { label: "Waleed Ahmad", url: "https://linkedin.com/in/waleedahmad" },
    twitter: { label: "@waleedahmad", url: "https://twitter.com/waleedahmad" },
  },
  availability: "Open to opportunities",
};

// ============================================================
//  EMAIL / CONTACT FORM  (uses EmailJS — free tier: 200/mo)
//  1. Sign up at https://emailjs.com
//  2. Create a service (Gmail / Outlook) and note the Service ID
//  3. Create an email template and note the Template ID
//  4. Copy your Public Key from Account → API Keys
//  Set EMAILJS_ENABLED = true once all three values are filled in
// ============================================================
export const EMAILJS = {
  enabled: false,                     // ← set to true after filling in keys below
  serviceId: "YOUR_SERVICE_ID",      // e.g. "service_abc123"
  templateId: "YOUR_TEMPLATE_ID",     // e.g. "template_xyz789"
  publicKey: "YOUR_PUBLIC_KEY",      // e.g. "abcDEF_ghiJKL"
};

// ============================================================
//  COLOR PALETTE
//  All Tailwind utility classes. Change "cyan" to "violet",
//  "indigo", "sky", "rose", "amber", etc.
// ============================================================
export const THEME = {
  // Primary accent color (used on headings, badges, focus rings, etc.)
  accent: "cyan",       // change to any Tailwind color name

  // Secondary accent (used on project card stripes, emerald badges, etc.)
  accentAlt: "emerald", // change to any Tailwind color name

  // Background colors
  bg: {
    page: { light: "#ffffff", dark: "#0c0c0e" },
    surface: { light: "#f9fafb", dark: "#111113" },
    hover: { light: "#f3f4f6", dark: "rgba(255,255,255,0.04)" },
  },

  // Text colors
  text: {
    primary: { light: "#111827", dark: "#ffffff" },
    secondary: { light: "#6b7280", dark: "#9ca3af" },
    muted: { light: "#9ca3af", dark: "#6b7280" },
  },

  // Border colors
  border: {
    default: { light: "rgba(229,231,235,0.8)", dark: "rgba(255,255,255,0.08)" },
    hover: { light: "rgba(209,213,219,1)", dark: "rgba(255,255,255,0.16)" },
  },

  // Terminal card accent line
  terminalPrompt: "#06b6d4",  // cyan-500 hex

  // Navigation bar
  navbar: {
    bg: { light: "rgba(255,255,255,0.85)", dark: "rgba(12,12,14,0.9)" },
    border: { light: "rgba(229,231,235,0.6)", dark: "rgba(255,255,255,0.06)" },
  },
};

// ============================================================
//  FONT FAMILIES  (import from Google Fonts in index.html)
// ============================================================
export const FONTS = {
  sans: "'Inter', system-ui, sans-serif",
  mono: "'JetBrains Mono', 'Fira Code', monospace",
};

// ============================================================
//  SKILLS  — edit categories and items freely
// ============================================================
export const SKILLS = {
  Languages: ["Java", "Python", "TypeScript", "SQL", "Bash", "Kotlin"],
  Frontend: ["React.js", "Next.js", "Tailwind CSS", "Vite", "HTML/CSS"],
  Backend: ["Spring Boot", "FastAPI", "Node.js", "REST APIs", "gRPC", "GraphQL"],
  Databases: ["PostgreSQL", "MySQL", "Redis", "MongoDB", "InfluxDB"],
  "AI & Automation": ["LangChain", "OpenAI API", "Hugging Face", "Celery", "Airflow"],
  Tools: ["Docker", "Kubernetes", "GitHub Actions", "Nginx", "Grafana", "Kafka"],
};

// ============================================================
//  PROJECTS  — add / remove / edit freely
// ============================================================
export const PROJECTS = [
  {
    name: "FlowIQ",
    tagline: "AI-Powered Workflow Intelligence Platform",
    description:
      "Intelligent workflow automation engine that learns from business processes, detects bottlenecks, and auto-optimizes task routing using ML pipelines built on Spring Boot.",
    tags: ["Spring Boot", "Python", "LangChain", "PostgreSQL", "Redis", "Docker"],
    category: "AI Systems",
    status: "Production",
    github: { label: "waleedahmad/flowiq", url: "https://github.com/waleedahmad/flowiq" },
    demo: { label: "flowiq.dev", url: "#" },
    accent: "cyan",
  },
  {
    name: "Neon Labs",
    tagline: "Developer Infrastructure & Testing SDK",
    description:
      "Full-featured SDK and developer toolkit for distributed system testing. Includes contract testing, load simulation, and CI/CD pipeline integration with real-time analytics.",
    tags: ["Java", "Kotlin", "gRPC", "Kafka", "InfluxDB", "Grafana"],
    category: "Dev Tools",
    status: "Open Source",
    github: { label: "waleedahmad/neon-labs", url: "https://github.com/waleedahmad/neon-labs" },
    demo: { label: "neonlabs.dev", url: "#" },
    accent: "emerald",
  },
  {
    name: "E-Commerce Platform",
    tagline: "Scalable Multi-Vendor Commerce Engine",
    description:
      "High-throughput multi-vendor e-commerce backend handling 50K+ concurrent users. Features event-driven inventory, payment orchestration, and real-time order tracking.",
    tags: ["Spring Boot", "React", "MySQL", "Stripe", "RabbitMQ", "Nginx"],
    category: "Full Stack",
    status: "Production",
    github: { label: "waleedahmad/ecommerce", url: "https://github.com/waleedahmad/ecommerce" },
    demo: { label: "Live demo", url: "#" },
    accent: "cyan",
  },
  {
    name: "Legacy Docs Generator",
    tagline: "AI-Assisted Codebase Documentation Engine",
    description:
      "Automated documentation generator that parses legacy codebases, infers intent using LLMs, and produces structured Markdown/Confluence-ready documentation at scale.",
    tags: ["Python", "OpenAI", "AST Parsing", "FastAPI", "Jinja2"],
    category: "AI & Automation",
    status: "Internal Tool",
    github: { label: "waleedahmad/docgen", url: "https://github.com/waleedahmad/docgen" },
    demo: { label: "Case study", url: "#" },
    accent: "emerald",
  },
  {
    name: "SentraCore",
    tagline: "Zero-Trust API Gateway & Security Layer",
    description:
      "Enterprise-grade API gateway with zero-trust architecture, JWT/OAuth2 management, rate limiting, threat detection, and centralized audit logging for microservice clusters.",
    tags: ["Spring Security", "OAuth2", "Redis", "Prometheus", "Helm", "K8s"],
    category: "Infrastructure",
    status: "Production",
    github: { label: "waleedahmad/sentracore", url: "https://github.com/waleedahmad/sentracore" },
    demo: { label: "Live demo", url: "#" },
    accent: "cyan",
  },
  {
    name: "DevLedger",
    tagline: "Engineering Time & Delivery Tracker",
    description:
      "Lightweight project delivery tracking system built for small engineering teams. Git-integrated, sprint-aware, and designed for async-first distributed teams.",
    tags: ["Next.js", "Prisma", "PostgreSQL", "GitHub API", "Vercel"],
    category: "Dev Tools",
    status: "Beta",
    github: { label: "waleedahmad/devledger", url: "https://github.com/waleedahmad/devledger" },
    demo: { label: "devledger.app", url: "#" },
    accent: "emerald",
  },
];

// ============================================================
//  GITHUB STATS  — update manually or wire up GitHub API
// ============================================================
export const GITHUB_STATS = [
  { label: "Public Repos", value: "24+" },
  { label: "Contributions", value: "800+" },
  { label: "Languages", value: "8" },
  { label: "Stars Earned", value: "140+" },
];