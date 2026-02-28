"use client";

import { useState } from "react";
import { Copy, Maximize2, Minimize2 } from "lucide-react";

const terminalHistory = [
  { type: "input", text: "$ openclaw status" },
  {
    type: "output",
    text: `OpenClaw v3.2.1
Status: running
Gateway: 127.0.0.1:18789
Agents: 4 active, 1 idle, 1 stopped
Memory: 2.8 GB / 6.0 GB (burst)
Storage: 1.2 GB / 5.0 GB
Uptime: 31d 4h 22m`,
  },
  { type: "input", text: "$ openclaw agents list" },
  {
    type: "output",
    text: `ID          NAME              STATUS    CPU    MEM     MSGS
agent-001   Inbox Manager     running   12%    420MB   1,247
agent-002   Code Reviewer     running    8%    380MB     893
agent-003   Slack Concierge   running    6%    350MB   3,421
agent-004   Research Agent    idle       0%    280MB     156
agent-005   Data Pipeline     stopped    0%      0MB      42
agent-006   Sales Outreach    error      0%      0MB      89`,
  },
  { type: "input", text: "$ openclaw logs agent-001 --tail 5" },
  {
    type: "output",
    text: `[2026-02-28 17:23:01] INFO  Processed email from john@acme.co → drafted reply
[2026-02-28 17:24:15] INFO  Calendar invite accepted: "Sprint Planning" (Mar 3, 10:00 CET)
[2026-02-28 17:25:02] INFO  Flagged urgent: "Production incident - API latency spike"
[2026-02-28 17:26:44] INFO  Processed email from sarah@contoso.com → archived (newsletter)
[2026-02-28 17:28:03] INFO  Heartbeat OK — next check in 5m`,
  },
  { type: "input", text: "$ openclaw skills installed" },
  {
    type: "output",
    text: `SKILL               VERSION   AGENT         STATUS
email-triage        2.1.0     agent-001     active
calendar-manager    1.4.2     agent-001     active
smart-reply         3.0.1     agent-001     active
code-review         2.8.0     agent-002     active
pr-summary          1.2.0     agent-002     active
slack-responder     4.1.0     agent-003     active
web-research        1.0.3     agent-004     idle`,
  },
];

export default function TerminalPage() {
  const [isFullscreen, setIsFullscreen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Web Terminal</h1>
          <p className="mt-1 text-sm text-white/50">
            Full shell access to your OpenClaw instance &middot;
            HMAC-authenticated session
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs text-green-400">
            <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
            Connected
          </span>
        </div>
      </div>

      <div
        className={`terminal-window ${isFullscreen ? "fixed inset-4 z-50" : ""}`}
      >
        <div className="terminal-header">
          <div className="terminal-dot bg-red-500/80" />
          <div className="terminal-dot bg-yellow-500/80" />
          <div className="terminal-dot bg-green-500/80" />
          <span className="ml-2 flex-1 text-xs text-white/40 font-mono">
            root@nc-a1b2c3 ~ OpenClaw Terminal
          </span>
          <div className="flex items-center gap-2">
            <button className="text-white/30 hover:text-white/60">
              <Copy className="h-3.5 w-3.5" />
            </button>
            <button
              className="text-white/30 hover:text-white/60"
              onClick={() => setIsFullscreen(!isFullscreen)}
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
        <div
          className={`overflow-y-auto p-4 font-mono text-sm leading-relaxed ${isFullscreen ? "h-[calc(100%-44px)]" : "h-[600px]"}`}
        >
          <div className="mb-4 text-white/30">
            Welcome to NanoClaw Terminal v1.0.0
            <br />
            Instance: nc-a1b2c3.nanoclaw.io | Region: eu-west-1
            <br />
            Session authenticated via HMAC token (expires in 23h 58m)
            <br />
            Type &apos;help&apos; for available commands.
            <br />
            ─────────────────────────────────────────
          </div>

          {terminalHistory.map((entry, i) => (
            <div key={i} className="mb-2">
              {entry.type === "input" ? (
                <div className="text-white/70">
                  <span className="text-brand-400">
                    {entry.text.slice(0, 2)}
                  </span>
                  {entry.text.slice(2)}
                </div>
              ) : (
                <pre className="whitespace-pre-wrap text-white/50">
                  {entry.text}
                </pre>
              )}
            </div>
          ))}

          <div className="flex items-center text-white/70">
            <span className="text-brand-400">$ </span>
            <span className="animate-pulse">_</span>
          </div>
        </div>
      </div>
    </div>
  );
}
