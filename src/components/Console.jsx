// src/components/Console.jsx
// ─────────────────────────────────────────────────────────────────
//  Draggable interactive terminal console for the portfolio.
//  All content is driven by theme.config.js — edit that file to
//  change what the terminal returns.
// ─────────────────────────────────────────────────────────────────

import { useState, useEffect, useRef } from "react";
import Draggable from "react-draggable";
import { OWNER, SKILLS, PROJECTS, GITHUB_STATS } from "../theme.config.js";

// ─── command registry ─────────────────────────────────────────────
const CMD_LIST = [
  "help", "ls",
  "whoami", "cat about",
  "cat skills", "cat projects", "cat contact",
  "ls links", "echo $status",
  "pwd", "clear", "exit",
];

function buildOutput(cmd) {
  switch (cmd) {
    case "help":
      return [
        "AVAILABLE COMMANDS",
        "──────────────────────────────────────",
        "  whoami          about me",
        "  cat about       full bio & focus areas",
        "  cat skills      skill list by category",
        "  cat projects    all projects",
        "  cat contact     contact info",
        "  ls links        social & profile links",
        "  echo $status    availability",
        "  ls              list all commands",
        "  pwd             current directory",
        "  clear           clear screen",
        "  exit            close console",
        "",
        "Tip: press ↑ / ↓ to navigate history",
        "     press Tab to autocomplete",
      ].join("\n");

    case "ls":
      return CMD_LIST.filter((c) => c !== "exit" && c !== "clear")
        .map((c) => `  ${c}`)
        .join("\n");

    case "whoami":
      return [
        `Name:    ${OWNER.name}`,
        `Role:    ${OWNER.title}`,
        "",
        OWNER.tagline,
      ].join("\n");

    case "cat about":
      return [
        "# about.txt",
        "",
        `  Name:     ${OWNER.name}`,
        `  Role:     ${OWNER.title}`,
        "",
        `  ${OWNER.bio}`,
        "",
        "  Focus areas:",
        "    → Spring Boot microservices & distributed systems",
        "    → AI-integrated backend pipelines (LangChain, OpenAI)",
        "    → Automation-first architecture & developer tooling",
        "    → Zero-trust security layers & API gateways",
      ].join("\n");

    case "cat skills": {
      const lines = ["# skills.txt", ""];
      Object.entries(SKILLS).forEach(([cat, items]) => {
        lines.push(`  [${cat}]`);
        lines.push(`    ${items.join("  ·  ")}`);
        lines.push("");
      });
      return lines.join("\n");
    }

    case "cat projects": {
      const lines = [`# projects.txt  (${PROJECTS.length} total)`, ""];
      PROJECTS.forEach((p, i) => {
        lines.push(`  [${i + 1}] ${p.name}  (${p.status})`);
        lines.push(`      ${p.tagline}`);
        lines.push(`      Category: ${p.category}`);
        lines.push(`      Stack:    ${p.tags.join(" · ")}`);
        lines.push(`      GitHub:   ${p.github.label}`);
        lines.push("");
      });
      return lines.join("\n");
    }

    case "cat contact":
      return [
        "# contact.txt",
        "",
        `  email     →  ${OWNER.email}`,
        `  github    →  ${OWNER.links.github.label}`,
        `  linkedin  →  ${OWNER.links.linkedin.label}`,
        `  twitter   →  ${OWNER.links.twitter.label}`,
      ].join("\n");

    case "ls links":
      return [
        "# links/",
        "",
        `  github    →  ${OWNER.links.github.url}`,
        `  linkedin  →  ${OWNER.links.linkedin.url}`,
        `  twitter   →  ${OWNER.links.twitter.url}`,
      ].join("\n");

    case "echo $status":
      return `🟢  ${OWNER.availability}`;

    case "pwd":
      return "/home/waleed/portfolio";

    default:
      return null;
  }
}

// ─── welcome banner ────────────────────────────────────────────────
const BOOT_LINES = [
  { type: "sys", content: "PORTFOLIO KERNEL v1.0.0" },
  { type: "sys", content: `LOADED: ${OWNER.name} — ${OWNER.title}` },
  { type: "sys", content: "Type 'help' for commands." },
];

// ─── component ────────────────────────────────────────────────────
export default function Console() {
  const [isOpen, setIsOpen] = useState(false);
  const [history, setHistory] = useState(BOOT_LINES);
  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyPointer, setHistoryPointer] = useState(-1);

  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const nodeRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 50);
  }, [isOpen]);

  // ── command processor ──────────────────────────────────────────
  const processCommand = (rawInput) => {
    const trimmed = rawInput.trim();
    const cmd = trimmed.toLowerCase();

    if (cmd === "clear") {
      setHistory([]);
      return null;
    }
    if (cmd === "exit") {
      setIsOpen(false);
      return null;
    }

    const result = buildOutput(cmd);
    if (result !== null) return result;
    return `bash: ${cmd}: command not found — type 'help'`;
  };

  // ── keyboard handler ───────────────────────────────────────────
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      const trimmed = input.trim();
      if (!trimmed) return;

      setHistory((prev) => [...prev, { type: "user", content: `❯ ${trimmed}` }]);
      setCmdHistory((prev) => [trimmed, ...prev]);
      setHistoryPointer(-1);
      setInput("");

      const response = processCommand(trimmed);
      if (response !== null) {
        setHistory((prev) => [...prev, { type: "sys", content: response }]);
      }
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(historyPointer + 1, cmdHistory.length - 1);
      if (next >= 0) { setHistoryPointer(next); setInput(cmdHistory[next]); }
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyPointer > 0) {
        const next = historyPointer - 1;
        setHistoryPointer(next);
        setInput(cmdHistory[next]);
      } else {
        setHistoryPointer(-1);
        setInput("");
      }
    }

    if (e.key === "Tab") {
      e.preventDefault();
      const partial = input.trim().toLowerCase();
      if (!partial) return;
      const match = CMD_LIST.find((c) => c.startsWith(partial) && c !== partial);
      if (match) setInput(match);
    }
  };

  // ── closed state: floating button ─────────────────────────────
  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        title="Open interactive terminal"
        className="fixed bottom-6 right-6 z-[9999] flex items-center gap-2 pl-3 pr-4 h-10 rounded-xl shadow-2xl border transition-all hover:scale-105 active:scale-95 cursor-pointer group"
        style={{
          backgroundColor: "var(--console-bg-glass)",
          borderColor: "var(--console-border)",
          color: "var(--console-accent)",
          backdropFilter: "blur(12px)",
        }}
      >
        <span className="font-mono font-bold text-base leading-none" style={{ color: "var(--console-accent)" }}>{">_"}</span>
        <span
          className="font-mono text-[11px] transition-colors"
          style={{ color: "var(--console-text-muted)" }}
        >
          terminal
        </span>
      </button>
    );
  }

  // ── open state: draggable console ─────────────────────────────
  return (
    <Draggable nodeRef={nodeRef} handle=".drag-handle" bounds="body">
      <div
        ref={nodeRef}
        className="fixed top-24 right-6 w-full max-w-[500px] rounded-2xl overflow-hidden z-[9999] flex flex-col font-mono shadow-2xl"
        style={{
          backgroundColor: "var(--console-bg-glass)",
          border: "1px solid var(--console-border)",
          color: "var(--console-text-main)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
        }}
      >
        {/* ── title bar ── */}
        <div
          className="drag-handle px-4 py-3 flex items-center justify-between border-b cursor-grab active:cursor-grabbing select-none"
          style={{
            backgroundColor: "var(--console-bg-surface)",
            borderColor: "var(--console-border)",
          }}
        >
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setIsOpen(false)}
              className="w-3 h-3 rounded-full bg-[#ff5f57] hover:opacity-75 transition-opacity"
              title="Close"
            />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <span
            className="text-[10px] font-black tracking-[0.25em] uppercase"
            style={{ color: "var(--console-text-muted)" }}
          >
            portfolio_console
          </span>
          <div className="w-16" />
        </div>

        {/* ── output area ── */}
        <div
          className="h-80 overflow-y-auto p-5 space-y-1.5 text-[12.5px] leading-relaxed select-text"
          onClick={() => inputRef.current?.focus()}
          style={{ cursor: "text" }}
        >
          {history.map((line, i) => (
            <div
              key={i}
              className={
                line.type === "user"
                  ? "mt-3 mb-1.5 pl-2 border-l-2 whitespace-pre-wrap"
                  : "whitespace-pre-wrap opacity-90"
              }
              style={{
                borderColor: line.type === "user" ? "var(--console-accent)" : "transparent",
                color: line.type === "user" ? "var(--console-accent)" : "inherit",
              }}
            >
              {line.content}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* ── input area ── */}
        <div
          className="px-4 py-3 flex items-center gap-3 border-t"
          style={{
            backgroundColor: "var(--console-bg-surface)",
            borderColor: "var(--console-border)",
          }}
        >
          <span
            className="font-bold animate-pulse select-none text-base leading-none"
            style={{ color: "var(--console-accent)" }}
          >
            ❯
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            spellCheck="false"
            className="bg-transparent border-none outline-none flex-1 text-[12.5px]"
            placeholder="type a command…"
            style={{ color: "var(--console-text-main)" }}
          />
        </div>
      </div>
    </Draggable>
  );
}
