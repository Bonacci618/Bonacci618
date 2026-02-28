"use client";

const MONTHLY_SPEND = [
  { month: "Sep", spend: 42 },
  { month: "Oct", spend: 58 },
  { month: "Nov", spend: 71 },
  { month: "Dec", spend: 89 },
  { month: "Jan", spend: 112 },
  { month: "Feb", spend: 127 },
];

const PER_AGENT = [
  { name: "slack-bot", spend: 38.20, tokens: "3.8M", requests: 15200, pct: 30 },
  { name: "research-agent", spend: 32.10, tokens: "3.2M", requests: 12400, pct: 25 },
  { name: "code-reviewer", spend: 24.50, tokens: "2.1M", requests: 8900, pct: 19 },
  { name: "data-pipeline", spend: 18.90, tokens: "1.6M", requests: 5100, pct: 15 },
  { name: "security-scanner", spend: 8.40, tokens: "0.6M", requests: 2800, pct: 7 },
  { name: "doc-writer", spend: 5.30, tokens: "0.4M", requests: 3800, pct: 4 },
];

const ALERTS = [
  { level: "warning" as const, message: "slack-bot is on track to exceed €50/month budget", time: "2 hours ago" },
  { level: "info" as const, message: "research-agent API usage up 23% this week", time: "6 hours ago" },
  { level: "success" as const, message: "Monthly spend is 14% under projected budget", time: "1 day ago" },
];

const maxSpend = Math.max(...MONTHLY_SPEND.map((m) => m.spend));

export default function AnalyticsPage() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Analytics</h1>

      {/* Summary Cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-sm text-zinc-400">Total Spend (MTD)</p>
          <p className="mt-1 text-2xl font-bold text-warning">€127.40</p>
          <p className="mt-1 text-xs text-zinc-500">Budget: €200.00</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-sm text-zinc-400">Total Tokens</p>
          <p className="mt-1 text-2xl font-bold text-primary">12.4M</p>
          <p className="mt-1 text-xs text-zinc-500">+18% vs last month</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-sm text-zinc-400">API Calls</p>
          <p className="mt-1 text-2xl font-bold text-success">48,219</p>
          <p className="mt-1 text-xs text-zinc-500">+8.4K this week</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-sm text-zinc-400">Avg Cost/Request</p>
          <p className="mt-1 text-2xl font-bold text-accent">€0.0026</p>
          <p className="mt-1 text-xs text-zinc-500">-8% vs last month</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* API Spend Chart */}
        <div className="lg:col-span-2 rounded-xl border border-border bg-surface p-6">
          <h2 className="mb-6 font-semibold">Monthly API Spend</h2>
          <div className="flex items-end gap-4 h-48">
            {MONTHLY_SPEND.map((m) => (
              <div key={m.month} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs text-zinc-400">€{m.spend}</span>
                <div
                  className="w-full rounded-t-md bg-gradient-to-t from-primary/60 to-primary"
                  style={{ height: `${(m.spend / maxSpend) * 100}%` }}
                />
                <span className="text-xs text-zinc-500">{m.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Usage Alerts */}
        <div className="rounded-xl border border-border bg-surface p-6">
          <h2 className="mb-4 font-semibold">Usage Alerts</h2>
          <div className="space-y-3">
            {ALERTS.map((alert, i) => (
              <div key={i} className="flex gap-3 text-sm">
                <span className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${
                  alert.level === "warning" ? "bg-warning" : alert.level === "success" ? "bg-success" : "bg-primary"
                }`} />
                <div>
                  <p className="text-zinc-300">{alert.message}</p>
                  <p className="text-xs text-zinc-600">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Per-Agent Usage Breakdown */}
      <div className="mt-6 rounded-xl border border-border bg-surface overflow-hidden">
        <div className="border-b border-border px-6 py-4">
          <h2 className="font-semibold">Per-Agent Usage Breakdown</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50 text-xs text-zinc-500">
                <th className="px-6 py-3 text-left font-medium">Agent</th>
                <th className="px-6 py-3 text-left font-medium">Spend</th>
                <th className="px-6 py-3 text-left font-medium">Tokens</th>
                <th className="px-6 py-3 text-left font-medium">Requests</th>
                <th className="px-6 py-3 text-left font-medium">Share</th>
              </tr>
            </thead>
            <tbody>
              {PER_AGENT.map((agent) => (
                <tr key={agent.name} className="border-b border-border/30 last:border-0">
                  <td className="px-6 py-3 font-mono text-primary">{agent.name}</td>
                  <td className="px-6 py-3 text-warning">€{agent.spend.toFixed(2)}</td>
                  <td className="px-6 py-3 text-zinc-400">{agent.tokens}</td>
                  <td className="px-6 py-3 text-zinc-400">{agent.requests.toLocaleString()}</td>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-20 overflow-hidden rounded-full bg-border">
                        <div className="h-full rounded-full bg-primary" style={{ width: `${agent.pct}%` }} />
                      </div>
                      <span className="text-xs text-zinc-500">{agent.pct}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
