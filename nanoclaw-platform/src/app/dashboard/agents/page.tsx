"use client";

import { useState } from "react";
import {
  Bot,
  Plus,
  Search,
  Filter,
  Play,
  Pause,
  RotateCw,
  Trash2,
  Settings,
  MessageSquare,
  Cpu,
  HardDrive,
  Clock,
  Globe,
  Terminal,
  Eye,
  ChevronRight,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

type AgentStatus = "running" | "idle" | "stopped" | "error";

interface Agent {
  id: string;
  name: string;
  description: string;
  status: AgentStatus;
  model: string;
  integrations: string[];
  messages: number;
  uptime: string;
  cpu: string;
  memory: string;
  lastActive: string;
  skills: string[];
  heartbeat: string;
}

const mockAgents: Agent[] = [
  {
    id: "agent-001",
    name: "Inbox Manager",
    description:
      "Triages incoming email, drafts responses, manages calendar invites, and flags urgent messages.",
    status: "running",
    model: "claude-sonnet-4-20250514",
    integrations: ["Gmail", "Google Calendar", "Notion"],
    messages: 1247,
    uptime: "31d 4h",
    cpu: "12%",
    memory: "420 MB",
    lastActive: "2 min ago",
    skills: ["email-triage", "calendar-manager", "smart-reply"],
    heartbeat: "Every 5 min",
  },
  {
    id: "agent-002",
    name: "Code Reviewer",
    description:
      "Reviews pull requests, runs linting checks, suggests improvements, and auto-approves clean PRs.",
    status: "running",
    model: "claude-sonnet-4-20250514",
    integrations: ["GitHub", "Linear", "Slack"],
    messages: 893,
    uptime: "14d 8h",
    cpu: "8%",
    memory: "380 MB",
    lastActive: "5 min ago",
    skills: ["code-review", "lint-check", "pr-summary"],
    heartbeat: "On webhook",
  },
  {
    id: "agent-003",
    name: "Slack Concierge",
    description:
      "Answers team questions, routes support tickets, summarizes threads, and manages channel hygiene.",
    status: "running",
    model: "gpt-4o",
    integrations: ["Slack", "Notion", "Jira"],
    messages: 3421,
    uptime: "28d 12h",
    cpu: "6%",
    memory: "350 MB",
    lastActive: "1 min ago",
    skills: ["slack-responder", "ticket-router", "thread-summarizer"],
    heartbeat: "Real-time",
  },
  {
    id: "agent-004",
    name: "Research Agent",
    description:
      "Browses the web, compiles research summaries, tracks competitor activity, and saves findings to Notion.",
    status: "idle",
    model: "claude-sonnet-4-20250514",
    integrations: ["Web Browser", "Notion", "Telegram"],
    messages: 156,
    uptime: "7d 2h",
    cpu: "0%",
    memory: "280 MB",
    lastActive: "2 hours ago",
    skills: ["web-research", "competitor-tracker", "summary-writer"],
    heartbeat: "Every 30 min",
  },
  {
    id: "agent-005",
    name: "Data Pipeline",
    description:
      "Runs ETL jobs, processes CSV uploads, generates analytics reports, and syncs databases.",
    status: "stopped",
    model: "claude-haiku-4-5-20251001",
    integrations: ["PostgreSQL", "AWS S3", "Slack"],
    messages: 42,
    uptime: "0d",
    cpu: "0%",
    memory: "0 MB",
    lastActive: "1 day ago",
    skills: ["etl-runner", "csv-processor", "report-generator"],
    heartbeat: "Every 1 hour",
  },
  {
    id: "agent-006",
    name: "Sales Outreach",
    description:
      "Drafts personalized outreach emails, tracks responses, and manages CRM pipeline updates.",
    status: "error",
    model: "gpt-4o-mini",
    integrations: ["HubSpot", "Gmail", "LinkedIn"],
    messages: 89,
    uptime: "0d",
    cpu: "0%",
    memory: "0 MB",
    lastActive: "3 hours ago",
    skills: ["email-composer", "crm-sync", "lead-scorer"],
    heartbeat: "Every 15 min",
  },
];

const statusConfig: Record<
  AgentStatus,
  { label: string; color: string; bg: string }
> = {
  running: {
    label: "Running",
    color: "text-green-400",
    bg: "bg-green-400",
  },
  idle: { label: "Idle", color: "text-amber-400", bg: "bg-amber-400" },
  stopped: {
    label: "Stopped",
    color: "text-white/30",
    bg: "bg-white/20",
  },
  error: { label: "Error", color: "text-red-400", bg: "bg-red-400" },
};

export default function AgentsPage() {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [filter, setFilter] = useState<AgentStatus | "all">("all");
  const [showCreateModal, setShowCreateModal] = useState(false);

  const filteredAgents =
    filter === "all"
      ? mockAgents
      : mockAgents.filter((a) => a.status === filter);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Agent Management</h1>
          <p className="mt-1 text-sm text-white/50">
            Deploy, configure, and monitor your AI agents
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary gap-2 text-sm"
        >
          <Plus className="h-4 w-4" />
          New Agent
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            placeholder="Search agents..."
            className="w-full rounded-lg border border-white/10 bg-white/5 py-2 pl-10 pr-4 text-sm text-white placeholder-white/30 outline-none focus:border-brand-500/50"
          />
        </div>
        <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 p-1">
          {(["all", "running", "idle", "stopped", "error"] as const).map(
            (status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                  filter === status
                    ? "bg-white/10 text-white"
                    : "text-white/40 hover:text-white/70"
                )}
              >
                {status === "all"
                  ? `All (${mockAgents.length})`
                  : `${statusConfig[status].label} (${mockAgents.filter((a) => a.status === status).length})`}
              </button>
            )
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Agent list */}
        <div className="space-y-3 lg:col-span-2">
          {filteredAgents.map((agent) => (
            <div
              key={agent.id}
              onClick={() => setSelectedAgent(agent)}
              className={cn(
                "cursor-pointer rounded-xl border p-5 transition-all",
                selectedAgent?.id === agent.id
                  ? "border-brand-500/50 bg-brand-500/5"
                  : "border-white/10 bg-white/[0.02] hover:border-white/20"
              )}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div
                    className={cn(
                      "mt-1 flex h-10 w-10 items-center justify-center rounded-lg",
                      agent.status === "running"
                        ? "bg-green-500/10"
                        : agent.status === "error"
                          ? "bg-red-500/10"
                          : "bg-white/5"
                    )}
                  >
                    <Bot
                      className={cn(
                        "h-5 w-5",
                        agent.status === "running"
                          ? "text-green-400"
                          : agent.status === "error"
                            ? "text-red-400"
                            : "text-white/40"
                      )}
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{agent.name}</h3>
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-medium",
                          statusConfig[agent.status].color,
                          `${statusConfig[agent.status].bg}/10`
                        )}
                      >
                        {statusConfig[agent.status].label}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-white/40">
                      {agent.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {agent.integrations.map((int) => (
                        <span
                          key={int}
                          className="rounded bg-white/5 px-2 py-0.5 text-[10px] text-white/50"
                        >
                          {int}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  {agent.status === "running" ? (
                    <button
                      className="rounded p-1.5 text-white/30 hover:bg-white/5 hover:text-amber-400"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Pause className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      className="rounded p-1.5 text-white/30 hover:bg-white/5 hover:text-green-400"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Play className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    className="rounded p-1.5 text-white/30 hover:bg-white/5 hover:text-white/60"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <RotateCw className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-4 border-t border-white/5 pt-4">
                <div>
                  <div className="text-xs text-white/30">Messages</div>
                  <div className="text-sm font-medium">
                    {agent.messages.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-white/30">CPU</div>
                  <div className="text-sm font-medium">{agent.cpu}</div>
                </div>
                <div>
                  <div className="text-xs text-white/30">Memory</div>
                  <div className="text-sm font-medium">{agent.memory}</div>
                </div>
                <div>
                  <div className="text-xs text-white/30">Last Active</div>
                  <div className="text-sm font-medium">{agent.lastActive}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Agent detail panel */}
        <div className="rounded-xl border border-white/10 bg-white/[0.02]">
          {selectedAgent ? (
            <div>
              <div className="border-b border-white/5 p-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold">{selectedAgent.name}</h2>
                  <button
                    onClick={() => setSelectedAgent(null)}
                    className="text-white/30 hover:text-white/60"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-1 font-mono text-xs text-white/30">
                  {selectedAgent.id}
                </p>
              </div>

              <div className="divide-y divide-white/5 p-5">
                <div className="pb-4">
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/30">
                    Configuration
                  </h3>
                  <div className="space-y-2.5 text-sm">
                    <div className="flex justify-between">
                      <span className="text-white/40">Model</span>
                      <span className="font-mono text-xs text-white/70">
                        {selectedAgent.model}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">Heartbeat</span>
                      <span className="text-white/70">
                        {selectedAgent.heartbeat}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">Uptime</span>
                      <span className="text-white/70">
                        {selectedAgent.uptime}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">Status</span>
                      <span
                        className={statusConfig[selectedAgent.status].color}
                      >
                        {statusConfig[selectedAgent.status].label}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="py-4">
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/30">
                    Installed Skills
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedAgent.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-brand-500/20 bg-brand-500/10 px-2.5 py-1 text-xs text-brand-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="py-4">
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/30">
                    Integrations
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedAgent.integrations.map((int) => (
                      <span
                        key={int}
                        className="rounded bg-white/5 px-2.5 py-1 text-xs text-white/60"
                      >
                        {int}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-4">
                  <button className="flex w-full items-center justify-between rounded-lg border border-white/10 px-3 py-2.5 text-sm text-white/60 transition-colors hover:bg-white/5">
                    <span className="flex items-center gap-2">
                      <Terminal className="h-4 w-4" />
                      Open Terminal
                    </span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button className="flex w-full items-center justify-between rounded-lg border border-white/10 px-3 py-2.5 text-sm text-white/60 transition-colors hover:bg-white/5">
                    <span className="flex items-center gap-2">
                      <Eye className="h-4 w-4" />
                      View Logs
                    </span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button className="flex w-full items-center justify-between rounded-lg border border-white/10 px-3 py-2.5 text-sm text-white/60 transition-colors hover:bg-white/5">
                    <span className="flex items-center gap-2">
                      <Settings className="h-4 w-4" />
                      Agent Settings
                    </span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button className="flex w-full items-center justify-between rounded-lg border border-red-500/20 px-3 py-2.5 text-sm text-red-400/60 transition-colors hover:bg-red-500/5">
                    <span className="flex items-center gap-2">
                      <Trash2 className="h-4 w-4" />
                      Delete Agent
                    </span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center p-8 text-center">
              <Bot className="mb-3 h-8 w-8 text-white/20" />
              <p className="text-sm text-white/40">
                Select an agent to view details
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Create Agent Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="mx-4 w-full max-w-lg rounded-xl border border-white/10 bg-surface-900 p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Create New Agent</h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-white/40 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm text-white/60">
                  Agent Name
                </label>
                <input
                  type="text"
                  placeholder="e.g., Support Bot"
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-brand-500/50"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm text-white/60">
                  Description
                </label>
                <textarea
                  placeholder="What should this agent do?"
                  rows={3}
                  className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-brand-500/50"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm text-white/60">
                  Model
                </label>
                <select className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-brand-500/50">
                  <option value="claude-sonnet-4-20250514">Claude Sonnet 4</option>
                  <option value="claude-opus-4-20250514">Claude Opus 4</option>
                  <option value="claude-haiku-4-5-20251001">Claude Haiku 4.5</option>
                  <option value="gpt-4o">GPT-4o</option>
                  <option value="gpt-4o-mini">GPT-4o Mini</option>
                  <option value="local">Local Model (Ollama)</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm text-white/60">
                  Heartbeat Interval
                </label>
                <select className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-brand-500/50">
                  <option>Real-time (webhook)</option>
                  <option>Every 5 minutes</option>
                  <option>Every 15 minutes</option>
                  <option>Every 30 minutes</option>
                  <option>Every hour</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm text-white/60">
                  Integrations
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Gmail",
                    "Slack",
                    "GitHub",
                    "Notion",
                    "WhatsApp",
                    "Telegram",
                    "Discord",
                    "Linear",
                  ].map((int) => (
                    <button
                      key={int}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60 transition-colors hover:border-brand-500/50 hover:bg-brand-500/10 hover:text-brand-300"
                    >
                      {int}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="btn-secondary text-sm"
                >
                  Cancel
                </button>
                <button className="btn-primary text-sm">Create Agent</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
