"use client";

import {
  Bot,
  Cpu,
  HardDrive,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  Zap,
  CheckCircle2,
  AlertTriangle,
  MoreHorizontal,
  Play,
  Pause,
  RotateCw,
} from "lucide-react";

const stats = [
  {
    label: "Active Agents",
    value: "4",
    change: "+1",
    trend: "up",
    icon: Bot,
    color: "text-brand-400",
  },
  {
    label: "CPU Usage",
    value: "34%",
    change: "-8%",
    trend: "down",
    icon: Cpu,
    color: "text-green-400",
  },
  {
    label: "Memory",
    value: "2.8 GB",
    change: "+0.3 GB",
    trend: "up",
    icon: HardDrive,
    color: "text-amber-400",
  },
  {
    label: "Uptime",
    value: "99.97%",
    change: "31d",
    trend: "up",
    icon: Activity,
    color: "text-emerald-400",
  },
];

const agents = [
  {
    name: "Inbox Manager",
    id: "agent-001",
    status: "running",
    type: "Email & Calendar",
    messages: 1247,
    lastActive: "2 min ago",
    cpu: "12%",
    memory: "420 MB",
  },
  {
    name: "Code Reviewer",
    id: "agent-002",
    status: "running",
    type: "GitHub Integration",
    messages: 893,
    lastActive: "5 min ago",
    cpu: "8%",
    memory: "380 MB",
  },
  {
    name: "Slack Concierge",
    id: "agent-003",
    status: "running",
    type: "Team Communication",
    messages: 3421,
    lastActive: "1 min ago",
    cpu: "6%",
    memory: "350 MB",
  },
  {
    name: "Research Agent",
    id: "agent-004",
    status: "idle",
    type: "Web Browsing & Notes",
    messages: 156,
    lastActive: "2 hours ago",
    cpu: "0%",
    memory: "280 MB",
  },
  {
    name: "Data Pipeline",
    id: "agent-005",
    status: "stopped",
    type: "ETL & Analytics",
    messages: 42,
    lastActive: "1 day ago",
    cpu: "0%",
    memory: "0 MB",
  },
];

const recentActivity = [
  {
    type: "success",
    message: "Inbox Manager processed 23 emails",
    time: "2 min ago",
  },
  {
    type: "success",
    message: "Code Reviewer approved PR #847",
    time: "5 min ago",
  },
  {
    type: "warning",
    message: "Research Agent API usage at 70% of daily limit",
    time: "1 hour ago",
  },
  {
    type: "success",
    message: "Slack Concierge resolved 5 support tickets",
    time: "1 hour ago",
  },
  {
    type: "success",
    message: "System backup completed successfully",
    time: "3 hours ago",
  },
  {
    type: "info",
    message: "OpenClaw updated to v3.2.1",
    time: "6 hours ago",
  },
];

export default function DashboardOverview() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-white/50">
          Instance nc-a1b2c3.nanoclaw.io &middot; Region eu-west-1 &middot;
          OpenClaw v3.2.1
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-white/10 bg-white/[0.02] p-5"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-white/50">{stat.label}</span>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold">{stat.value}</span>
              <span
                className={`flex items-center text-xs ${stat.trend === "up" ? "text-green-400" : "text-green-400"}`}
              >
                {stat.trend === "up" ? (
                  <ArrowUpRight className="h-3 w-3" />
                ) : (
                  <ArrowDownRight className="h-3 w-3" />
                )}
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Agents table */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-white/10 bg-white/[0.02]">
            <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
              <h2 className="font-semibold">Active Agents</h2>
              <button className="btn-primary py-1.5 text-xs">
                + New Agent
              </button>
            </div>
            <div className="divide-y divide-white/5">
              {agents.map((agent) => (
                <div
                  key={agent.id}
                  className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-white/[0.02]"
                >
                  <div
                    className={`h-2.5 w-2.5 rounded-full ${
                      agent.status === "running"
                        ? "bg-green-400"
                        : agent.status === "idle"
                          ? "bg-amber-400"
                          : "bg-white/20"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium truncate">{agent.name}</span>
                      <span className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-white/40 font-mono">
                        {agent.id}
                      </span>
                    </div>
                    <span className="text-xs text-white/40">{agent.type}</span>
                  </div>
                  <div className="hidden text-right sm:block">
                    <div className="text-sm text-white/70">
                      {agent.messages.toLocaleString()} msgs
                    </div>
                    <div className="text-xs text-white/40">
                      {agent.lastActive}
                    </div>
                  </div>
                  <div className="hidden text-right md:block">
                    <div className="text-sm text-white/70">{agent.cpu} CPU</div>
                    <div className="text-xs text-white/40">{agent.memory}</div>
                  </div>
                  <div className="flex items-center gap-1">
                    {agent.status === "running" ? (
                      <button className="rounded p-1.5 text-white/30 hover:bg-white/5 hover:text-white/60">
                        <Pause className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <button className="rounded p-1.5 text-white/30 hover:bg-white/5 hover:text-green-400">
                        <Play className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <button className="rounded p-1.5 text-white/30 hover:bg-white/5 hover:text-white/60">
                      <RotateCw className="h-3.5 w-3.5" />
                    </button>
                    <button className="rounded p-1.5 text-white/30 hover:bg-white/5 hover:text-white/60">
                      <MoreHorizontal className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent activity */}
        <div className="rounded-xl border border-white/10 bg-white/[0.02]">
          <div className="border-b border-white/5 px-5 py-4">
            <h2 className="font-semibold">Recent Activity</h2>
          </div>
          <div className="divide-y divide-white/5">
            {recentActivity.map((activity, i) => (
              <div key={i} className="flex gap-3 px-5 py-3.5">
                {activity.type === "success" ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-400" />
                ) : activity.type === "warning" ? (
                  <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-400" />
                ) : (
                  <Zap className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-400" />
                )}
                <div className="min-w-0">
                  <p className="text-sm text-white/70 truncate">
                    {activity.message}
                  </p>
                  <p className="flex items-center gap-1 text-xs text-white/30">
                    <Clock className="h-3 w-3" />
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Resource usage chart placeholder */}
      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
        <h2 className="mb-4 font-semibold">Resource Usage (24h)</h2>
        <div className="flex h-48 items-end gap-1">
          {Array.from({ length: 48 }).map((_, i) => {
            const height = 20 + Math.sin(i * 0.3) * 30 + Math.random() * 25;
            return (
              <div
                key={i}
                className="flex-1 rounded-t bg-brand-500/30 transition-colors hover:bg-brand-500/50"
                style={{ height: `${height}%` }}
              />
            );
          })}
        </div>
        <div className="mt-2 flex justify-between text-xs text-white/30">
          <span>24h ago</span>
          <span>12h ago</span>
          <span>Now</span>
        </div>
      </div>
    </div>
  );
}
