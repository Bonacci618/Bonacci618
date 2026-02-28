"use client";

const STATS = [
  { label: "Active Agents", value: "6", change: "+2 this week", color: "text-primary" },
  { label: "API Spend (MTD)", value: "€127.40", change: "+12% vs last month", color: "text-warning" },
  { label: "Total Requests", value: "48.2K", change: "+8.4K this week", color: "text-success" },
  { label: "Avg Response Time", value: "1.2s", change: "-0.3s improvement", color: "text-accent" },
];

const AGENTS = [
  { name: "research-agent", status: "Online", model: "GPT-4o", cpu: "12%", mem: "256 MB", requests: "12.4K" },
  { name: "code-reviewer", status: "Online", model: "Claude 3.5", cpu: "8%", mem: "192 MB", requests: "8.9K" },
  { name: "data-pipeline", status: "Idle", model: "GPT-4o-mini", cpu: "0%", mem: "64 MB", requests: "5.1K" },
  { name: "slack-bot", status: "Online", model: "Claude 3.5", cpu: "4%", mem: "128 MB", requests: "15.2K" },
  { name: "doc-writer", status: "Error", model: "GPT-4o", cpu: "0%", mem: "0 MB", requests: "3.8K" },
  { name: "security-scanner", status: "Online", model: "GPT-4o", cpu: "22%", mem: "512 MB", requests: "2.8K" },
];

const ACTIVITY = [
  { time: "2 min ago", text: "research-agent completed task #1847", type: "success" as const },
  { time: "5 min ago", text: "code-reviewer opened PR review for nanoclaw/core#234", type: "info" as const },
  { time: "12 min ago", text: "doc-writer encountered rate limit error", type: "error" as const },
  { time: "18 min ago", text: "slack-bot responded to 3 messages in #engineering", type: "info" as const },
  { time: "25 min ago", text: "security-scanner completed vulnerability scan", type: "success" as const },
  { time: "1 hour ago", text: "data-pipeline finished ETL job — 2.4M rows", type: "success" as const },
];

const USAGE_BARS = [
  { label: "CPU", value: 34, max: 100, color: "bg-primary" },
  { label: "Memory", value: 62, max: 100, color: "bg-accent" },
  { label: "Storage", value: 18, max: 50, color: "bg-success" },
  { label: "Network", value: 45, max: 100, color: "bg-warning" },
];

export default function DashboardOverview() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Dashboard Overview</h1>

      {/* Stat Cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="rounded-xl border border-border bg-surface p-5">
            <p className="text-sm text-zinc-400">{stat.label}</p>
            <p className={`mt-1 text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="mt-1 text-xs text-zinc-500">{stat.change}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Agents Table */}
        <div className="lg:col-span-2 rounded-xl border border-border bg-surface overflow-hidden">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h2 className="font-semibold">Agents</h2>
            <button className="rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20">
              + New Agent
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50 text-xs text-zinc-500">
                  <th className="px-5 py-3 text-left font-medium">Name</th>
                  <th className="px-5 py-3 text-left font-medium">Status</th>
                  <th className="px-5 py-3 text-left font-medium">Model</th>
                  <th className="px-5 py-3 text-left font-medium">CPU</th>
                  <th className="px-5 py-3 text-left font-medium">Memory</th>
                  <th className="px-5 py-3 text-left font-medium">Requests</th>
                </tr>
              </thead>
              <tbody>
                {AGENTS.map((agent) => (
                  <tr key={agent.name} className="border-b border-border/30 last:border-0 hover:bg-surface-2">
                    <td className="px-5 py-3 font-mono text-primary">{agent.name}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs ${
                          agent.status === "Online"
                            ? "text-success"
                            : agent.status === "Error"
                            ? "text-danger"
                            : "text-zinc-500"
                        }`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${
                          agent.status === "Online"
                            ? "bg-success"
                            : agent.status === "Error"
                            ? "bg-danger"
                            : "bg-zinc-500"
                        }`} />
                        {agent.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-zinc-400">{agent.model}</td>
                    <td className="px-5 py-3 text-zinc-400">{agent.cpu}</td>
                    <td className="px-5 py-3 text-zinc-400">{agent.mem}</td>
                    <td className="px-5 py-3 text-zinc-400">{agent.requests}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Feed + Resources */}
        <div className="space-y-6">
          {/* Activity Feed */}
          <div className="rounded-xl border border-border bg-surface">
            <div className="border-b border-border px-5 py-4">
              <h2 className="font-semibold">Activity Feed</h2>
            </div>
            <div className="p-4 space-y-3">
              {ACTIVITY.map((item, i) => (
                <div key={i} className="flex gap-3 text-sm">
                  <span className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${
                    item.type === "success" ? "bg-success" : item.type === "error" ? "bg-danger" : "bg-primary"
                  }`} />
                  <div>
                    <p className="text-zinc-300">{item.text}</p>
                    <p className="text-xs text-zinc-600">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Resource Usage */}
          <div className="rounded-xl border border-border bg-surface">
            <div className="border-b border-border px-5 py-4">
              <h2 className="font-semibold">Resource Usage</h2>
            </div>
            <div className="p-5 space-y-4">
              {USAGE_BARS.map((bar) => (
                <div key={bar.label}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-zinc-400">{bar.label}</span>
                    <span className="text-zinc-500">{bar.value}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-border">
                    <div
                      className={`h-full rounded-full ${bar.color}`}
                      style={{ width: `${bar.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
