// ─────────────────────────────────────────────────────────────
//  portfolio.jsx  ·  Waleed Ahmad
//  All personalisation lives in theme.config.js
// ─────────────────────────────────────────────────────────────

import { useState, useEffect, useCallback } from "react";
import {
  OWNER, EMAILJS, SKILLS, PROJECTS, GITHUB_STATS,
} from "./theme.config.js";
import Console from "./components/Console.jsx";

// ─── tiny EmailJS loader (no NPM package needed) ─────────────
function loadEmailJS() {
  return new Promise((resolve) => {
    if (window.emailjs) { resolve(window.emailjs); return; }
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    s.onload = () => { window.emailjs.init(EMAILJS.publicKey); resolve(window.emailjs); };
    document.head.appendChild(s);
  });
}

// ─── theme hook ───────────────────────────────────────────────
const THEME_KEY = "wa_theme";
function useTheme() {
  const [dark, setDarkState] = useState(() => {
    try {
      const s = localStorage.getItem(THEME_KEY);
      return s ? s === "dark" : true;
    } catch { return true; }
  });

  // Apply class on mount (before first toggle)
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setDark = useCallback((valOrFn) => {
    setDarkState((prev) => {
      const next = typeof valOrFn === "function" ? valOrFn(prev) : valOrFn;
      document.documentElement.classList.toggle("dark", next);
      try { localStorage.setItem(THEME_KEY, next ? "dark" : "light"); } catch { }
      return next;
    });
  }, []);

  return [dark, setDark];
}

// ─── status badge colours ─────────────────────────────────────
const STATUS_CLASSES = {
  Production: "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400",
  "Open Source": "bg-cyan-500/10 text-cyan-600 dark:bg-cyan-400/10 dark:text-cyan-400",
  "Internal Tool": "bg-amber-500/10 text-amber-600 dark:bg-amber-400/10 dark:text-amber-400",
  Beta: "bg-violet-500/10 text-violet-600 dark:bg-violet-400/10 dark:text-violet-400",
};


// ─────────────────────────────────────────────────────────────
//  NAVBAR

// ─────────────────────────────────────────────────────────────
function NavBar({ dark, setDark, activeSection }) {
  const [open, setOpen] = useState(false);
  const navLinks = ["about", "skills", "projects", "contact"];
  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setOpen(false); };

  return (
    <nav className="fixed top-0 inset-x-0 z-50 border-b border-gray-200/60 dark:border-white/[0.06] bg-white/[0.85] dark:bg-[#0c0c0e]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-5 h-14 flex items-center justify-between">
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-mono text-sm font-medium text-gray-900 dark:text-white flex items-center gap-2 group">
          <span className="text-cyan-500 group-hover:text-cyan-400 transition-colors">{">"}</span>
          <span>waleed.ahmad</span>
          <span className="w-1.5 h-4 bg-cyan-500 ml-0.5 animate-pulse opacity-70" />
        </button>

        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <button key={l} onClick={() => scrollTo(l)}
              className={`text-sm transition-colors ${activeSection === l
                ? "text-gray-900 dark:text-white font-medium"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"}`}>
              {l[0].toUpperCase() + l.slice(1)}
            </button>
          ))}
          <button onClick={() => setDark((d) => !d)}
            className="w-8 h-8 rounded-md flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/[0.07] transition-colors"
            aria-label="Toggle theme">
            {dark ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
        </div>

        <button className="md:hidden w-8 h-8 flex items-center justify-center text-gray-600 dark:text-gray-300" onClick={() => setOpen(!open)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
              : <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-gray-200/60 dark:border-white/[0.06] bg-white dark:bg-[#0c0c0e] px-5 py-3 flex flex-col gap-1">
          {navLinks.map((l) => (
            <button key={l} onClick={() => scrollTo(l)}
              className="text-left py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
              {l[0].toUpperCase() + l.slice(1)}
            </button>
          ))}
          <button onClick={() => { setDark((d) => !d); setOpen(false); }}
            className="text-left py-2 text-sm text-gray-600 dark:text-gray-300">
            {dark ? "☀ Light Mode" : "☾ Dark Mode"}
          </button>
        </div>
      )}
    </nav>
  );
}

// ─────────────────────────────────────────────────────────────
//  HERO
// ─────────────────────────────────────────────────────────────
function AnimatedTerminalCard() {
  const lines = [
    { prompt: true, cmd: "whoami" },
    { prompt: false, txt: "waleed.ahmad  →  backend engineer" },
    { prompt: true, cmd: "cat stack.txt" },
    { prompt: false, txt: "Java · Spring Boot · Python · React" },
    { prompt: false, txt: "PostgreSQL · Redis · Docker · K8s" },
    { prompt: true, cmd: "echo $STATUS" },
    { prompt: false, txt: `🟢  ${OWNER.availability}`, green: true },
    { prompt: true, cmd: "cat focus.txt" },
    { prompt: false, txt: "AI-integrated backends" },
    { prompt: false, txt: "Scalable microservices" },
    { prompt: false, txt: "Automation-first architecture" },
  ];
  const delays = [0, 200, 600, 800, 950, 1400, 1600, 2000, 2200, 2300, 2400];
  const [visible, setVisible] = useState(0);
  useEffect(() => {
    const timers = lines.map((_, i) => setTimeout(() => setVisible((v) => Math.max(v, i + 1)), delays[i] + 400));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="rounded-xl border border-gray-200/80 dark:border-white/[0.08] bg-gray-50 dark:bg-[#111113] overflow-hidden shadow-sm">
      <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-gray-200/60 dark:border-white/[0.06] bg-gray-100/60 dark:bg-white/[0.03]">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-gray-400 dark:text-gray-500">zsh — ~/portfolio  (↘ interactive terminal)</span>
      </div>
      <div className="p-4 font-mono text-[13px] leading-relaxed space-y-0.5 min-h-[260px]">
        {lines.slice(0, visible).map((l, i) => (
          <div key={i} className={l.green ? "text-emerald-500 dark:text-emerald-400" : l.prompt ? "text-gray-800 dark:text-gray-200" : "text-gray-500 dark:text-gray-400"}>
            {l.prompt
              ? <><span className="text-cyan-500">❯</span><span className="text-emerald-500 dark:text-emerald-400 mx-1">~</span><span>{l.cmd}</span></>
              : <span className="pl-4">{l.txt}</span>}
          </div>
        ))}
        {visible === lines.length && (
          <div className="flex items-center mt-1">
            <span className="text-cyan-500">❯</span>
            <span className="ml-1 w-1.5 h-4 bg-cyan-500 animate-pulse opacity-70" />
          </div>
        )}
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="pt-28 pb-20 px-5 max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/[0.1] bg-gray-50 dark:bg-white/[0.04] text-xs text-gray-500 dark:text-gray-400 font-mono mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {OWNER.availability}
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 dark:text-white leading-[1.1] mb-4">{OWNER.name}</h1>
          <p className="text-lg font-mono text-cyan-600 dark:text-cyan-400 mb-5 font-medium">{OWNER.title}</p>
          <p className="text-[15px] text-gray-600 dark:text-gray-400 leading-relaxed mb-8 max-w-lg">{OWNER.tagline} {OWNER.bio}</p>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="px-4 py-2.5 rounded-lg bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-medium hover:opacity-90 transition-opacity">
              View Projects
            </button>
            <a href={OWNER.links.github.url} target="_blank" rel="noreferrer"
              className="px-4 py-2.5 rounded-lg border border-gray-200 dark:border-white/[0.1] text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-50 dark:hover:bg-white/[0.05] transition-colors flex items-center gap-2">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              {OWNER.links.github.label}
            </a>
            {OWNER.resumeUrl ? (
              <a href={OWNER.resumeUrl} target="_blank" rel="noreferrer"
                className="px-4 py-2.5 rounded-lg border border-gray-200 dark:border-white/[0.1] text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-50 dark:hover:bg-white/[0.05] transition-colors flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Resume
              </a>
            ) : (
              <span title="Set OWNER.resumeUrl in theme.config.js to enable this button"
                className="px-4 py-2.5 rounded-lg border border-dashed border-gray-300 dark:border-white/[0.1] text-gray-400 dark:text-gray-600 text-sm cursor-not-allowed flex items-center gap-2 select-none">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Resume
              </span>
            )}
          </div>
        </div>
        <div><AnimatedTerminalCard /></div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
//  ABOUT
// ─────────────────────────────────────────────────────────────
function AboutSection() {
  const cards = [
    {
      title: "Backend Architecture", desc: "Resilient microservices and distributed systems with Spring Boot and event-driven patterns.",
      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>
    },
    {
      title: "AI Systems", desc: "Integrating LLMs and ML pipelines into production backend systems using LangChain and OpenAI APIs.",
      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" /></svg>
    },
    {
      title: "Automation", desc: "Workflow automation tools, CI/CD pipelines, and developer productivity systems.",
      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 3 21 3 21 8" /><line x1="4" y1="20" x2="21" y2="3" /><polyline points="21 16 21 21 16 21" /><line x1="15" y1="15" x2="21" y2="21" /></svg>
    },
    {
      title: "Full Stack Dev", desc: "End-to-end products with React frontends backed by robust, scalable APIs.",
      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M9 21V9" /></svg>
    },
  ];
  return (
    <section id="about" className="py-20 px-5 border-t border-gray-100 dark:border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20 items-start">
          <div>
            <p className="font-mono text-xs text-cyan-500 dark:text-cyan-400 mb-3 uppercase tracking-widest">About</p>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-5 tracking-tight">Engineering reliable systems that scale</h2>
            <p className="text-[15px] text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              I'm a backend-focused full stack developer with deep experience in Spring Boot microservices, AI-integrated systems, and automation-driven architectures.
            </p>
            <p className="text-[15px] text-gray-600 dark:text-gray-400 leading-relaxed">
              My work spans from zero-trust API gateways to AI-powered documentation generators. Clean architecture, observability, and maintainability are core to how I build.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cards.map((c) => (
              <div key={c.title} className="p-4 rounded-xl border border-gray-200/80 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] hover:border-gray-300 dark:hover:border-white/[0.14] transition-colors group">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gray-100 dark:bg-white/[0.06] text-cyan-600 dark:text-cyan-400 mb-3 group-hover:bg-cyan-50 dark:group-hover:bg-cyan-500/10 transition-colors">{c.icon}</div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1.5">{c.title}</h3>
                <p className="text-[13px] text-gray-500 dark:text-gray-400 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
//  SKILLS
// ─────────────────────────────────────────────────────────────
function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-5 border-t border-gray-100 dark:border-white/[0.06] bg-gray-50/50 dark:bg-white/[0.015]">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-xs text-cyan-500 dark:text-cyan-400 mb-3 uppercase tracking-widest">Skills</p>
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-10 tracking-tight">Technical toolkit</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Object.entries(SKILLS).map(([cat, items]) => (
            <div key={cat} className="p-4 rounded-xl border border-gray-200/80 dark:border-white/[0.08] bg-white dark:bg-[#111113]">
              <p className="font-mono text-[11px] text-cyan-500 dark:text-cyan-400 uppercase tracking-widest mb-3">{cat}</p>
              <div className="flex flex-wrap gap-1.5">
                {items.map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded-md text-[12px] bg-gray-100 dark:bg-white/[0.06] text-gray-700 dark:text-gray-300 font-mono">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
//  PROJECTS
// ─────────────────────────────────────────────────────────────
function ProjectCard({ p }) {
  const isCyan = p.accent === "cyan";
  return (
    <div className="group rounded-xl border border-gray-200/80 dark:border-white/[0.08] bg-white dark:bg-[#111113] overflow-hidden hover:border-gray-300 dark:hover:border-white/[0.16] transition-all duration-200 hover:shadow-md dark:hover:shadow-black/30 flex flex-col">
      <div className={`h-1.5 w-full ${isCyan ? "bg-gradient-to-r from-cyan-500 to-sky-500" : "bg-gradient-to-r from-emerald-500 to-teal-500"}`} />
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-base font-bold text-gray-900 dark:text-white">{p.name}</h3>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-medium ${STATUS_CLASSES[p.status]}`}>{p.status}</span>
            </div>
            <p className="text-xs font-mono text-gray-400 dark:text-gray-500">{p.category}</p>
          </div>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4 flex-1">{p.description}</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {p.tags.map((t) => (
            <span key={t} className="px-2 py-0.5 rounded text-[11px] font-mono bg-gray-100 dark:bg-white/[0.05] text-gray-600 dark:text-gray-400">{t}</span>
          ))}
        </div>
        <div className="flex items-center gap-3 pt-3 border-t border-gray-100 dark:border-white/[0.06]">
          <a href={p.github.url} target="_blank" rel="noreferrer"
            className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            {p.github.label}
          </a>
          <a href={p.demo.url} target="_blank" rel="noreferrer"
            className={`flex items-center gap-1.5 text-xs font-medium ml-auto transition-colors ${isCyan ? "text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300" : "text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300"}`}>
            {p.demo.label}
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-5 border-t border-gray-100 dark:border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-xs text-cyan-500 dark:text-cyan-400 mb-3 uppercase tracking-widest">Projects</p>
        <div className="flex flex-col sm:flex-row sm:items-end gap-3 mb-10">
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Selected work</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">{PROJECTS.length} projects · production &amp; open source</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((p) => <ProjectCard key={p.name} p={p} />)}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
//  GITHUB STATS
// ─────────────────────────────────────────────────────────────
function GitHubSection() {
  return (
    <section className="py-16 px-5 border-t border-gray-100 dark:border-white/[0.06] bg-gray-50/50 dark:bg-white/[0.015]">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-xs text-cyan-500 dark:text-cyan-400 uppercase tracking-widest mb-8">GitHub Activity</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {GITHUB_STATS.map((s) => (
            <div key={s.label} className="p-4 rounded-xl border border-gray-200/80 dark:border-white/[0.08] bg-white dark:bg-[#111113] text-center">
              <p className="text-2xl font-bold text-gray-900 dark:text-white font-mono">{s.value}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 flex justify-center">
          <a href={OWNER.links.github.url} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            View {OWNER.links.github.label} on GitHub →
          </a>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
//  CONTACT  —  EmailJS or mailto fallback
// ─────────────────────────────────────────────────────────────
function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errMsg, setErrMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!EMAILJS.enabled) {
      const sub = encodeURIComponent(`Portfolio contact from ${form.name}`);
      const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
      window.open(`mailto:${OWNER.email}?subject=${sub}&body=${body}`);
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      const ejs = await loadEmailJS();
      await ejs.send(EMAILJS.serviceId, EMAILJS.templateId, {
        from_name: form.name, from_email: form.email, message: form.message, to_email: OWNER.email,
      });
      setStatus("sent");
    } catch (err) {
      setErrMsg(err?.text ?? "Delivery failed. Please email directly.");
      setStatus("error");
    }
  };

  const socials = [
    { label: "Email", value: OWNER.email, href: `mailto:${OWNER.email}`, fill: false, path: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6" },
    { label: "LinkedIn", value: OWNER.links.linkedin.label, href: OWNER.links.linkedin.url, fill: false, path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" },
    { label: "GitHub", value: OWNER.links.github.label, href: OWNER.links.github.url, fill: true, path: "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" },
  ];

  return (
    <section id="contact" className="py-20 px-5 border-t border-gray-100 dark:border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <p className="font-mono text-xs text-cyan-500 dark:text-cyan-400 mb-3 uppercase tracking-widest">Contact</p>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-5 tracking-tight">Let's build something</h2>
            <p className="text-[15px] text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
              Open to backend engineering, full-stack, and AI systems roles. Also happy to discuss technical challenges, OSS collaboration, or freelance projects.
            </p>
            <div className="space-y-3">
              {socials.map((c) => (
                <a key={c.label} href={c.href} target={c.label !== "Email" ? "_blank" : undefined} rel="noreferrer"
                  className="flex items-center gap-3 group w-fit">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gray-100 dark:bg-white/[0.06] text-gray-500 dark:text-gray-400 shrink-0 group-hover:bg-cyan-50 dark:group-hover:bg-cyan-500/10 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill={c.fill ? "currentColor" : "none"} stroke={c.fill ? "none" : "currentColor"} strokeWidth="2">
                      <path d={c.path} />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[11px] text-gray-400 dark:text-gray-500 font-mono uppercase tracking-wide">{c.label}</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">{c.value}</p>
                  </div>
                </a>
              ))}
            </div>
            {!EMAILJS.enabled && (
              <p className="mt-6 text-[12px] font-mono text-gray-400 dark:text-gray-500 border border-dashed border-gray-200 dark:border-white/[0.08] rounded-lg px-3 py-2 leading-relaxed">
                💡 Form uses mailto fallback. Enable real delivery:<br />
                Set <span className="text-cyan-500">EMAILJS.enabled = true</span> in theme.config.js
              </p>
            )}
          </div>

          <div className="rounded-xl border border-gray-200/80 dark:border-white/[0.08] p-6 bg-white dark:bg-[#111113]">
            {status === "sent" ? (
              <div className="flex flex-col items-center justify-center h-full py-8 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center mb-4">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-emerald-500">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <p className="font-semibold text-gray-900 dark:text-white mb-1">Message sent</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">I'll get back to you within 24 hours.</p>
                <button onClick={() => { setStatus("idle"); setForm({ name: "", email: "", message: "" }); }}
                  className="mt-4 text-xs text-cyan-500 dark:text-cyan-400 hover:underline">Send another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-gray-500 dark:text-gray-400 mb-1.5">Name</label>
                    <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-3 py-2.5 rounded-lg border border-gray-200 dark:border-white/[0.1] bg-gray-50 dark:bg-white/[0.04] text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500/50 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-gray-500 dark:text-gray-400 mb-1.5">Email</label>
                    <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full px-3 py-2.5 rounded-lg border border-gray-200 dark:border-white/[0.1] bg-gray-50 dark:bg-white/[0.04] text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500/50 transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-mono text-gray-500 dark:text-gray-400 mb-1.5">Message</label>
                  <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-200 dark:border-white/[0.1] bg-gray-50 dark:bg-white/[0.04] text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500/50 transition-all resize-none" />
                </div>
                {status === "error" && (
                  <p className="text-xs text-red-500 dark:text-red-400 font-mono">{errMsg}</p>
                )}
                <button type="submit" disabled={status === "sending"}
                  className="w-full py-2.5 rounded-lg bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2">
                  {status === "sending"
                    ? <><svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" strokeOpacity=".25" /><path d="M12 2a10 10 0 0 1 10 10" strokeOpacity=".75" /></svg>Sending…</>
                    : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
//  FOOTER
// ─────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-gray-100 dark:border-white/[0.06] py-8 px-5">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-sm text-gray-400 dark:text-gray-500">
          <span className="text-cyan-500">{">"}</span> {OWNER.name.toLowerCase().replace(" ", ".")}
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500">Built with React · Vite · Tailwind CSS</p>
        <p className="text-xs text-gray-400 dark:text-gray-500">© {new Date().getFullYear()} {OWNER.name}</p>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────────────────────
//  ROOT
// ─────────────────────────────────────────────────────────────
export default function Portfolio() {
  const [dark, setDark] = useTheme();
  const [activeSection, setAS] = useState("hero");

  useEffect(() => {
    const ids = ["about", "skills", "projects", "contact"];
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setAS(e.target.id); }),
      { rootMargin: "-40% 0px -50% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-[#0c0c0e] text-gray-900 dark:text-white transition-colors duration-200">
      <NavBar dark={dark} setDark={setDark} activeSection={activeSection} />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <GitHubSection />
        <ContactSection />
      </main>
      <Footer />
      <Console />
    </div>
  );
}