"use client";

import {
  BarChart3,
  TrendingUp,
  MessageSquare,
  DollarSign,
  Clock,
  ArrowUpRight,
} from "lucide-react";

const metrics = [
  {
    label: "Total Messages",
    value: "5,848",
    change: "+12.3%",
    icon: MessageSquare,
  },
  { label: "API Spend (MTD)", value: "$47.82", change: "+8.1%", icon: DollarSign },
  { label: "Avg Response Time", value: "1.2s", change: "-15%", icon: Clock },
  {
    label: "Tasks Completed",
    value: "423",
    change: "+22.4%",
    icon: TrendingUp,
  },
];

const agentBreakdown = [
  { name: "Slack Concierge", messages: 3421, spend: "$18.40", pct: 58 },
  { name: "Inbox Manager", messages: 1247, spend: "$12.30", pct: 21 },
  { name: "Code Reviewer", messages: 893, spend: "$9.80", pct: 15 },
  { name: "Research Agent", messages: 156, spend: "$5.20", pct: 4 },
  { name: "Data Pipeline", messages: 42, spend: "$1.50", pct: 1 },
  { name: "Sales Outreach", messages: 89, spend: "$0.62", pct: 1 },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="mt-1 text-sm text-white/50">
          Usage metrics, API spend tracking, and agent performance
        </p>
      </div>

      {/* Metric cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-xl border border-white/10 bg-white/[0.02] p-5"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-white/50">{m.label}</span>
              <m.icon className="h-4 w-4 text-brand-400" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold">{m.value}</span>
              <span className="flex items-center text-xs text-green-400">
                <ArrowUpRight className="h-3 w-3" />
                {m.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* API Spend chart */}
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
          <h2 className="mb-4 font-semibold">API Spend (Last 30 Days)</h2>
          <div className="flex h-52 items-end gap-1">
            {Array.from({ length: 30 }).map((_, i) => {
              const height =
                15 + Math.sin(i * 0.4) * 20 + Math.random() * 30 + i * 0.5;
              return (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-brand-500/40 to-brand-500/20 transition-colors hover:from-brand-500/60 hover:to-brand-500/40"
                  style={{ height: `${Math.min(height, 95)}%` }}
                />
              );
            })}
          </div>
          <div className="mt-2 flex justify-between text-xs text-white/30">
            <span>Jan 29</span>
            <span>Feb 13</span>
            <span>Feb 28</span>
          </div>
        </div>

        {/* Agent breakdown */}
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
          <h2 className="mb-4 font-semibold">Agent Usage Breakdown</h2>
          <div className="space-y-4">
            {agentBreakdown.map((agent) => (
              <div key={agent.name}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="text-white/70">{agent.name}</span>
                  <span className="text-white/40">
                    {agent.messages.toLocaleString()} msgs &middot;{" "}
                    {agent.spend}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-white/5">
                  <div
                    className="h-2 rounded-full bg-brand-500/60"
                    style={{ width: `${agent.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Usage alerts */}
      <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-5">
        <div className="flex items-start gap-3">
          <BarChart3 className="mt-0.5 h-5 w-5 text-amber-400" />
          <div>
            <h3 className="font-medium text-amber-300">
              Usage Alert: 70% of Daily API Limit
            </h3>
            <p className="mt-1 text-sm text-amber-300/60">
              Research Agent (agent-004) has consumed 70% of its configured
              daily API budget ($5.20 of $7.50). Consider adjusting the
              heartbeat interval or increasing the daily limit.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
