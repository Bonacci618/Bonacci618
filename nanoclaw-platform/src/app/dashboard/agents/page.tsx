"use client";

import { useState } from "react";

const AGENTS = [
  { id: 1, name: "research-agent", status: "Online", model: "GPT-4o", heartbeat: "5s", cpu: "12%", mem: "256 MB", uptime: "3d 14h", integrations: ["GitHub", "Web Search"], tasks: 1847, lastActive: "2 min ago" },
  { id: 2, name: "code-reviewer", status: "Online", model: "Claude 3.5 Sonnet", heartbeat: "10s", cpu: "8%", mem: "192 MB", uptime: "7d 2h", integrations: ["GitHub", "Slack"], tasks: 923, lastActive: "5 min ago" },
  { id: 3, name: "data-pipeline", status: "Idle", model: "GPT-4o-mini", heartbeat: "30s", cpu: "0%", mem: "64 MB", uptime: "12d 8h", integrations: ["PostgreSQL", "S3"], tasks: 2341, lastActive: "1 hour ago" },
  { id: 4, name: "slack-bot", status: "Online", model: "Claude 3.5 Sonnet", heartbeat: "3s", cpu: "4%", mem: "128 MB", uptime: "21d 16h", integrations: ["Slack", "Notion"], tasks: 5429, lastActive: "1 min ago" },
  { id: 5, name: "doc-writer", status: "Error", model: "GPT-4o", heartbeat: "10s", cpu: "0%", mem: "0 MB", uptime: "0h", integrations: ["Confluence", "GitHub"], tasks: 412, lastActive: "3 hours ago" },
  { id: 6, name: "security-scanner", status: "Online", model: "GPT-4o", heartbeat: "60s", cpu: "22%", mem: "512 MB", uptime: "5d 9h", integrations: ["GitHub", "Jira"], tasks: 189, lastActive: "8 min ago" },
];

const FILTERS = ["All", "Online", "Idle", "Error"];
const MODELS = ["GPT-4o", "GPT-4o-mini", "Claude 3.5 Sonnet", "Claude 3 Haiku", "Gemini 1.5 Pro", "Mistral Large"];

export default function AgentsPage() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<number | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  const filtered = AGENTS.filter((a) => filter === "All" || a.status === filter);
  const detail = AGENTS.find((a) => a.id === selected);

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold">Agent Management</h1>
        <button
          onClick={() => setShowCreate(true)}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-zinc-900 hover:bg-primary-dim"
        >
          + Create Agent
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="mb-6 flex gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              filter === f
                ? "bg-primary/10 text-primary"
                : "text-zinc-400 hover:text-foreground"
            }`}
          >
            {f}
            <span className="ml-1.5 text-xs text-zinc-600">
              ({f === "All" ? AGENTS.length : AGENTS.filter((a) => a.status === f).length})
            </span>
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Agent List */}
        <div className="lg:col-span-2 space-y-3">
          {filtered.map((agent) => (
            <button
              key={agent.id}
              onClick={() => setSelected(agent.id)}
              className={`w-full rounded-xl border p-5 text-left transition ${
                selected === agent.id
                  ? "border-primary bg-primary/5"
                  : "border-border bg-surface hover:border-zinc-600"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`h-2.5 w-2.5 rounded-full ${
                    agent.status === "Online" ? "bg-success" : agent.status === "Error" ? "bg-danger" : "bg-zinc-500"
                  }`} />
                  <span className="font-mono font-semibold">{agent.name}</span>
                </div>
                <span className="text-xs text-zinc-500">{agent.lastActive}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-4 text-xs text-zinc-400">
                <span>Model: {agent.model}</span>
                <span>CPU: {agent.cpu}</span>
                <span>Mem: {agent.mem}</span>
                <span>Tasks: {agent.tasks.toLocaleString()}</span>
              </div>
              <div className="mt-2 flex gap-1.5">
                {agent.integrations.map((int) => (
                  <span key={int} className="rounded-md bg-surface-2 px-2 py-0.5 text-xs text-zinc-500">
                    {int}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>

        {/* Detail Panel */}
        <div className="rounded-xl border border-border bg-surface p-6">
          {detail ? (
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className={`h-3 w-3 rounded-full ${
                  detail.status === "Online" ? "bg-success" : detail.status === "Error" ? "bg-danger" : "bg-zinc-500"
                }`} />
                <h2 className="text-lg font-bold font-mono">{detail.name}</h2>
              </div>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between"><span className="text-zinc-500">Status</span><span className={detail.status === "Online" ? "text-success" : detail.status === "Error" ? "text-danger" : "text-zinc-400"}>{detail.status}</span></div>
                <div className="flex justify-between"><span className="text-zinc-500">Model</span><span>{detail.model}</span></div>
                <div className="flex justify-between"><span className="text-zinc-500">Heartbeat</span><span>{detail.heartbeat}</span></div>
                <div className="flex justify-between"><span className="text-zinc-500">CPU</span><span>{detail.cpu}</span></div>
                <div className="flex justify-between"><span className="text-zinc-500">Memory</span><span>{detail.mem}</span></div>
                <div className="flex justify-between"><span className="text-zinc-500">Uptime</span><span>{detail.uptime}</span></div>
                <div className="flex justify-between"><span className="text-zinc-500">Total Tasks</span><span>{detail.tasks.toLocaleString()}</span></div>
                <div>
                  <span className="text-zinc-500">Integrations</span>
                  <div className="mt-1.5 flex gap-2">
                    {detail.integrations.map((i) => (
                      <span key={i} className="rounded-lg bg-surface-2 px-2.5 py-1 text-xs">{i}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-6 flex gap-2">
                <button className="flex-1 rounded-lg bg-primary/10 py-2 text-xs font-medium text-primary hover:bg-primary/20">
                  Restart
                </button>
                <button className="flex-1 rounded-lg bg-danger/10 py-2 text-xs font-medium text-danger hover:bg-danger/20">
                  Stop
                </button>
              </div>
            </div>
          ) : (
            <div className="flex h-full items-center justify-center py-20 text-zinc-600 text-sm">
              Select an agent to view details
            </div>
          )}
        </div>
      </div>

      {/* Create Agent Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-border bg-surface p-8 mx-4">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold">Create New Agent</h2>
              <button onClick={() => setShowCreate(false)} className="text-zinc-500 hover:text-foreground">✕</button>
            </div>
            <div className="space-y-5">
              <div>
                <label className="mb-1.5 block text-sm text-zinc-400">Agent Name</label>
                <input
                  type="text"
                  placeholder="my-agent"
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-mono focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm text-zinc-400">Model</label>
                <select className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none">
                  {MODELS.map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm text-zinc-400">Heartbeat Interval</label>
                <select className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none">
                  <option>3 seconds</option>
                  <option>5 seconds</option>
                  <option>10 seconds</option>
                  <option>30 seconds</option>
                  <option>60 seconds</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm text-zinc-400">Integrations</label>
                <div className="flex flex-wrap gap-2">
                  {["GitHub", "Slack", "Jira", "Notion", "PostgreSQL", "Web Search"].map((int) => (
                    <label key={int} className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs cursor-pointer hover:border-zinc-500">
                      <input type="checkbox" className="accent-primary" />
                      {int}
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-8 flex gap-3">
              <button
                onClick={() => setShowCreate(false)}
                className="flex-1 rounded-lg border border-border py-2.5 text-sm font-medium hover:bg-surface-2"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowCreate(false)}
                className="flex-1 rounded-lg bg-primary py-2.5 text-sm font-semibold text-zinc-900 hover:bg-primary-dim"
              >
                Create Agent
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
