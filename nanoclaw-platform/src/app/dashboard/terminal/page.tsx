"use client";

const TERMINAL_OUTPUT = [
  { type: "system" as const, text: "NanoClaw Terminal v1.0.0 — Connected to nanoclaw-instance-eu-01" },
  { type: "system" as const, text: "Type 'help' for available commands.\n" },
  { type: "input" as const, text: "nanoclaw> agent list" },
  { type: "output" as const, text: "┌─────────────────┬──────────┬────────────────────┬───────┬──────────┐" },
  { type: "output" as const, text: "│ Name            │ Status   │ Model              │ CPU   │ Memory   │" },
  { type: "output" as const, text: "├─────────────────┼──────────┼────────────────────┼───────┼──────────┤" },
  { type: "output" as const, text: "│ research-agent  │ ● Online │ gpt-4o             │ 12%   │ 256 MB   │" },
  { type: "output" as const, text: "│ code-reviewer   │ ● Online │ claude-3.5-sonnet  │ 8%    │ 192 MB   │" },
  { type: "output" as const, text: "│ data-pipeline   │ ○ Idle   │ gpt-4o-mini        │ 0%    │ 64 MB    │" },
  { type: "output" as const, text: "│ slack-bot       │ ● Online │ claude-3.5-sonnet  │ 4%    │ 128 MB   │" },
  { type: "output" as const, text: "│ doc-writer      │ ✗ Error  │ gpt-4o             │ 0%    │ 0 MB     │" },
  { type: "output" as const, text: "│ security-scan   │ ● Online │ gpt-4o             │ 22%   │ 512 MB   │" },
  { type: "output" as const, text: "└─────────────────┴──────────┴────────────────────┴───────┴──────────┘\n" },
  { type: "input" as const, text: "nanoclaw> agent logs research-agent --tail 5" },
  { type: "log" as const, text: "[2026-02-28 14:22:01] INFO  Starting task #1847: summarize arxiv.org/abs/2402.1234" },
  { type: "log" as const, text: "[2026-02-28 14:22:03] INFO  Fetching URL content... 200 OK (1.2s)" },
  { type: "log" as const, text: "[2026-02-28 14:22:05] INFO  Calling gpt-4o with 4,821 tokens" },
  { type: "log" as const, text: "[2026-02-28 14:22:08] INFO  Response received: 312 tokens (2.8s)" },
  { type: "log" as const, text: "[2026-02-28 14:22:08] INFO  Task #1847 completed successfully\n" },
  { type: "input" as const, text: "nanoclaw> agent restart doc-writer" },
  { type: "output" as const, text: "Stopping doc-writer... done" },
  { type: "output" as const, text: "Pulling latest image... done" },
  { type: "output" as const, text: "Injecting API keys... done" },
  { type: "output" as const, text: "Loading skills: confluence-writer, github-reader... done" },
  { type: "success" as const, text: "✅ doc-writer restarted and is now Online\n" },
  { type: "input" as const, text: "nanoclaw> metrics summary" },
  { type: "output" as const, text: "╔══════════════════════════════════════════════════╗" },
  { type: "output" as const, text: "║  NanoClaw Instance Metrics (Feb 2026)            ║" },
  { type: "output" as const, text: "╠══════════════════════════════════════════════════╣" },
  { type: "output" as const, text: "║  Total API Calls:      48,219                    ║" },
  { type: "output" as const, text: "║  Total Tokens Used:    12.4M                     ║" },
  { type: "output" as const, text: "║  API Spend MTD:        €127.40                   ║" },
  { type: "output" as const, text: "║  Avg Latency:          1.2s                      ║" },
  { type: "output" as const, text: "║  Uptime:               99.97%                    ║" },
  { type: "output" as const, text: "║  Active Containers:    5/6                       ║" },
  { type: "output" as const, text: "╚══════════════════════════════════════════════════╝" },
];

export default function TerminalPage() {
  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Web Terminal</h1>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs text-success">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            Connected
          </span>
        </div>
      </div>

      {/* Terminal */}
      <div className="flex-1 overflow-hidden rounded-xl border border-border bg-[#0c0c0e]">
        {/* Terminal header */}
        <div className="flex items-center gap-2 border-b border-border/50 bg-[#111113] px-4 py-2.5">
          <div className="h-3 w-3 rounded-full bg-danger/70" />
          <div className="h-3 w-3 rounded-full bg-warning/70" />
          <div className="h-3 w-3 rounded-full bg-success/70" />
          <span className="ml-2 text-xs text-zinc-600 font-mono">nanoclaw-instance-eu-01</span>
        </div>

        {/* Terminal body */}
        <div className="h-full overflow-y-auto p-4 font-mono text-sm leading-relaxed">
          {TERMINAL_OUTPUT.map((line, i) => (
            <div
              key={i}
              className={
                line.type === "input"
                  ? "text-primary font-semibold"
                  : line.type === "system"
                  ? "text-accent"
                  : line.type === "success"
                  ? "text-success"
                  : line.type === "log"
                  ? "text-zinc-500"
                  : "text-zinc-400"
              }
              style={{ whiteSpace: "pre-wrap" }}
            >
              {line.text}
            </div>
          ))}
          <div className="flex items-center text-primary">
            <span>nanoclaw&gt;&nbsp;</span>
            <span className="terminal-cursor">▋</span>
          </div>
        </div>
      </div>
    </div>
  );
}
