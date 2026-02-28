"use client";

import {
  Zap,
  Shield,
  Terminal,
  Globe,
  Clock,
  Cpu,
  Lock,
  Layers,
  Workflow,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "30-Second Deploy",
    description:
      "From signup to running instance in under 30 seconds. No config, no waiting. Your OpenClaw agent is live immediately.",
  },
  {
    icon: Terminal,
    title: "Full Terminal Access",
    description:
      "Web-based terminal with HMAC-authenticated sessions. Full root access to your container with persistent storage.",
  },
  {
    icon: Shield,
    title: "GDPR Compliant",
    description:
      "Data processed exclusively in EU regions. DPA included, right-to-erasure built in, and audit logs for every data operation.",
  },
  {
    icon: Globe,
    title: "850+ Integrations",
    description:
      "Connect to Gmail, Slack, Notion, WhatsApp, Telegram, Signal, and hundreds more through the OpenClaw ecosystem.",
  },
  {
    icon: Cpu,
    title: "Dedicated Resources",
    description:
      "2 vCPU, 4 GB RAM reserved (6 GB burst). Each instance runs in its own isolated container with dedicated compute.",
  },
  {
    icon: Clock,
    title: "Heartbeat Scheduler",
    description:
      "Wake your agent at configurable intervals. Run automated workflows, scheduled tasks, and proactive monitoring 24/7.",
  },
  {
    icon: Lock,
    title: "Container Isolation",
    description:
      "Per-tenant isolation with CPU, memory, and PID limits. One instance can never impact another. Your data stays yours.",
  },
  {
    icon: Layers,
    title: "Persistent Storage",
    description:
      "Data persists across restarts. Markdown-based memory, conversation history, and skill configurations survive container updates.",
  },
  {
    icon: Workflow,
    title: "Agent Orchestration",
    description:
      "Manage multiple agents from a single dashboard. Route tasks, monitor performance, and scale your AI workforce.",
  },
];

export function Features() {
  return (
    <section id="features" className="section-padding relative">
      <div className="absolute left-0 top-1/2 -translate-y-1/2">
        <div className="h-[500px] w-[300px] rounded-full bg-accent-500/5 blur-[100px]" />
      </div>

      <div className="container-wide relative mx-auto">
        <div className="mx-auto max-w-2xl text-center">
          <div className="badge mb-4">Platform Features</div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to{" "}
            <span className="gradient-text">run AI agents</span>
          </h2>
          <p className="mt-4 text-lg text-white/50">
            Enterprise infrastructure without the enterprise complexity.
            Deploy, manage, and scale your OpenClaw instances.
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="card group">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500/10 text-brand-400 transition-colors group-hover:bg-brand-500/20">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-2 font-semibold">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-white/50">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
