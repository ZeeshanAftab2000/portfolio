// ============================================================
//  PORTFOLIO THEME CONFIGURATION
//  Edit this file to change colors, fonts, links, and content
// ============================================================

export const OWNER = {
  name: "Zeeshan Aftab",
  title: "Frontend Developer",
  tagline: "I build responsive, accessible, and scalable frontend applications.",
  bio: "Specializing in React, modern CSS frameworks, and building performant web applications that deliver exceptional user experiences.",
  email: "zeeshan.aftab2000@.com",       // ← your real email address
  resumeUrl: "https://drive.google.com/file/d/1mKCDbipQL9T8empC2YOmSYm7UP03m-oN/view?usp=sharing",                      // ← paste your Google Drive / Notion / Dropbox URL here
  links: {
    github: { label: "zeeshanaftab", url: "https://github.com/ZeeshanAftab2000" },
    linkedin: { label: "Zeeshan Aftab", url: "https://linkedin.com/in/RajaZeeshanAftab" },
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
  enabled: true,                     // ← set to true after filling in keys below
  serviceId: "SERVICE_ID",      // e.g. "service_abc123"
  templateId: "TEMPLATE_ID",     // e.g. "template_xyz789"
  publicKey: "PUBLIC_KEY",      // e.g. "abcDEF_ghiJKL"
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
  "Frontend Dev": ["HTML", "CSS", "JS", "PHP", "React", "Tailwind"],
  Toolkit: ["Git", "SQL"],
};

// ============================================================
//  PROJECTS  — add / remove / edit freely
// ============================================================
export const PROJECTS = [
  {
    name: "Neon Labs",
    tagline: "Developer Infrastructure & Testing SDK",
    description:
      "Developed a dynamic website that allows users to explore and select PC components. Implemented backend functionality using PHP and SQL for storing and retrieving product data.",
    tags: ["Java", "Kotlin", "gRPC", "Kafka", "InfluxDB", "Grafana"],
    category: "Dev Tools",
    status: "Open Source",
    github: { label: "waleedahmad/neon-labs", url: "https://github.com/waleedahmad/neon-labs" },
    demo: { label: "neonlabs.dev", url: "#" },
    accent: "emerald",
  },
  {
    name: "Prime Drive",
    tagline: "Car Rental Store",
    description: "A comprehensive car rental platform with seamless booking and vehicle management.",
    tags: ["React", "Tailwind CSS", "Frontend"],
    category: "Frontend",
    status: "Production",
    github: { label: "zeeshan/primedrive", url: "#" },
    demo: { label: "Live demo", url: "https://github.com/ZeeshanAftab2000/PrimeDrive" },
    accent: "cyan",
  },
];

// ============================================================
//  GITHUB STATS  — update manually or wire up GitHub API
// ============================================================
export const GITHUB_STATS = [
  { label: "Public Repos", value: "10+" },
  { label: "Contributions", value: "30+" },
  { label: "Languages", value: "5+" },
  { label: "Stars Earned", value: "0" },
];