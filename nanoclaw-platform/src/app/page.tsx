"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

/* ─── Data ─── */
const FEATURES = [
  {
    icon: "🐳",
    title: "Container Isolation",
    desc: "Every agent runs in its own sandboxed container with resource limits, network policies, and automatic cleanup.",
  },
  {
    icon: "🖥️",
    title: "Web Dashboard",
    desc: "Full GUI to manage agents, view analytics, configure settings, and browse skills — no CLI required.",
  },
  {
    icon: "🔌",
    title: "850+ Integrations",
    desc: "Connect to any API, database, or service. Pre-built connectors for GitHub, Slack, Jira, and hundreds more.",
  },
  {
    icon: "🛡️",
    title: "GDPR Compliant",
    desc: "EU-only data residency, DPA templates, right-to-erasure pipelines, AES-256 encryption at rest.",
  },
  {
    icon: "📊",
    title: "Real-time Analytics",
    desc: "Track API spend per agent, monitor resource usage, set budget alerts, and export reports.",
  },
  {
    icon: "🧩",
    title: "Skill Marketplace",
    desc: "Browse, install, and monetize agent skills. Extend your agents with community-built capabilities.",
  },
  {
    icon: "🔑",
    title: "Bring Your Own Keys",
    desc: "Use your own API keys for OpenAI, Anthropic, Google, and more. Full cost transparency.",
  },
  {
    icon: "⚡",
    title: "One-Command Deploy",
    desc: "Go from zero to running agents in under 5 minutes. Docker Compose for dev, Kubernetes for scale.",
  },
  {
    icon: "🌍",
    title: "Multi-Region Ready",
    desc: "Deploy to any cloud or on-prem. Scale from a single €50/mo server to multi-region clusters.",
  },
];

const INTEGRATIONS = [
  "OpenAI", "Anthropic", "Google AI", "Mistral", "Cohere", "Hugging Face",
  "GitHub", "GitLab", "Bitbucket", "Slack", "Discord", "Telegram",
  "Jira", "Linear", "Notion", "Confluence", "PostgreSQL", "Redis",
  "MongoDB", "Elasticsearch", "AWS S3", "Docker", "Kubernetes", "Prometheus",
];

const COMPARISON = [
  { feature: "Self-hosted option", nano: true, other: false },
  { feature: "Web dashboard GUI", nano: true, other: false },
  { feature: "GDPR compliance built-in", nano: true, other: false },
  { feature: "Skill marketplace", nano: true, other: false },
  { feature: "Container isolation", nano: true, other: true },
  { feature: "Open source", nano: true, other: true },
  { feature: "BYOK API keys", nano: true, other: false },
  { feature: "Budget alerts", nano: true, other: false },
  { feature: "EU data residency", nano: true, other: false },
  { feature: "Multi-region support", nano: true, other: false },
];

const PRICING = [
  {
    name: "Starter",
    price: "Free",
    period: "forever",
    desc: "For individuals and small projects",
    features: [
      "Up to 3 agents",
      "Community support",
      "Basic dashboard",
      "1 GB storage",
      "Docker Compose deploy",
    ],
    cta: "Get Started Free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "€49",
    period: "/month",
    desc: "For teams and growing startups",
    features: [
      "Unlimited agents",
      "Priority support",
      "Full analytics dashboard",
      "50 GB storage",
      "Kubernetes deploy",
      "GDPR compliance tools",
      "Skill marketplace access",
      "Budget alerts",
    ],
    cta: "Start Pro Trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For organizations with advanced needs",
    features: [
      "Everything in Pro",
      "Dedicated support engineer",
      "Custom SLA",
      "Unlimited storage",
      "Multi-region deploy",
      "SSO / SAML",
      "Audit logging",
      "Custom integrations",
    ],
    cta: "Contact Sales",
    highlight: false,
  },
];

const FAQ = [
  {
    q: "What is NanoClaw?",
    a: "NanoClaw is an open-source platform for deploying, managing, and scaling AI agents. You can self-host it on your own infrastructure or use our managed cloud offering.",
  },
  {
    q: "How is NanoClaw different from OpenClaw?",
    a: "NanoClaw provides a full web dashboard GUI, built-in GDPR compliance, a skill marketplace, and BYOK API key management — features not available in the base OpenClaw project.",
  },
  {
    q: "Can I use my own API keys?",
    a: "Yes! NanoClaw supports Bring Your Own Keys (BYOK) for all major AI providers including OpenAI, Anthropic, Google AI, Mistral, and more.",
  },
  {
    q: "Is NanoClaw GDPR compliant?",
    a: "Yes. NanoClaw is designed with GDPR compliance built-in: EU data residency, DPA templates, right-to-erasure pipelines, AES-256 encryption at rest, and TLS 1.3 in transit.",
  },
  {
    q: "How much does it cost to self-host?",
    a: "You can start with a single Hetzner Cloud server for about €50/month, supporting up to 100 concurrent users. The software itself is free and open source.",
  },
  {
    q: "What AI models are supported?",
    a: "NanoClaw supports any model accessible via API: OpenAI GPT-4o, Anthropic Claude, Google Gemini, Mistral, Cohere, local models via Ollama, and more.",
  },
  {
    q: "Can I build and sell skills?",
    a: "Yes! The skill marketplace lets you build custom agent skills and monetize them. Set your own pricing and reach thousands of NanoClaw users.",
  },
  {
    q: "How do I get started?",
    a: "Run our one-command installer: `docker compose up -d`. You'll have a fully running NanoClaw instance in under 5 minutes.",
  },
];

const TERMINAL_LINES = [
  { type: "input" as const, text: "$ nanoclaw deploy --name research-agent" },
  { type: "output" as const, text: "🔍 Pulling container image... done" },
  { type: "output" as const, text: "🐳 Creating isolated container... done" },
  { type: "output" as const, text: "🔑 Injecting API keys... done" },
  { type: "output" as const, text: "🧩 Loading skills: web-search, code-review, summarize" },
  { type: "output" as const, text: "📊 Attaching analytics pipeline... done" },
  { type: "output" as const, text: "✅ Agent 'research-agent' is live at :8080" },
  { type: "input" as const, text: "$ nanoclaw status" },
  { type: "output" as const, text: "┌─────────────────┬──────────┬───────┬──────────┐" },
  { type: "output" as const, text: "│ Agent           │ Status   │ CPU   │ Memory   │" },
  { type: "output" as const, text: "├─────────────────┼──────────┼───────┼──────────┤" },
  { type: "output" as const, text: "│ research-agent  │ ● Online │ 12%   │ 256 MB   │" },
  { type: "output" as const, text: "│ code-reviewer   │ ● Online │ 8%    │ 192 MB   │" },
  { type: "output" as const, text: "│ data-pipeline   │ ○ Idle   │ 0%    │ 64 MB    │" },
  { type: "output" as const, text: "└─────────────────┴──────────┴───────┴──────────┘" },
];

/* ─── Component ─── */
export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.08),transparent_60%)]" />
        <div className="mx-auto max-w-7xl px-6 text-center">
          <div className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-sm text-primary">
            Open Source • Self-Hosted • GDPR Ready
          </div>
          <h1 className="mx-auto max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Deploy AI Agents{" "}
            <span className="gradient-text">in Minutes</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400 md:text-xl">
            The open-source platform to self-host, manage, and scale AI agents on your
            infrastructure. Full dashboard, 850+ integrations, GDPR compliance built-in.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/dashboard"
              className="rounded-lg bg-primary px-8 py-3 font-semibold text-zinc-900 transition hover:bg-primary-dim"
            >
              Start Free →
            </Link>
            <Link
              href="/pricing"
              className="rounded-lg border border-border px-8 py-3 font-semibold text-foreground transition hover:bg-surface"
            >
              View Pricing
            </Link>
          </div>

          {/* Terminal Mockup */}
          <div className="mx-auto mt-16 max-w-3xl">
            <div className="glow overflow-hidden rounded-xl border border-border bg-surface">
              <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                <div className="h-3 w-3 rounded-full bg-danger/80" />
                <div className="h-3 w-3 rounded-full bg-warning/80" />
                <div className="h-3 w-3 rounded-full bg-success/80" />
                <span className="ml-2 text-xs text-zinc-500 font-mono">nanoclaw — terminal</span>
              </div>
              <div className="p-4 text-left font-mono text-sm leading-relaxed">
                {TERMINAL_LINES.map((line, i) => (
                  <div
                    key={i}
                    className={
                      line.type === "input"
                        ? "text-primary font-semibold"
                        : "text-zinc-400"
                    }
                  >
                    {line.text}
                  </div>
                ))}
                <span className="terminal-cursor text-primary">▋</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">
              Everything You Need to <span className="gradient-text">Run AI Agents</span>
            </h2>
            <p className="mt-4 text-zinc-400">
              From deployment to monitoring, NanoClaw handles it all.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="rounded-xl border border-border bg-surface p-6 transition hover:border-primary/40 hover:bg-surface-2"
              >
                <div className="mb-3 text-3xl">{f.icon}</div>
                <h3 className="mb-2 text-lg font-semibold">{f.title}</h3>
                <p className="text-sm text-zinc-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Badges */}
      <section className="border-y border-border bg-surface py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">
              <span className="gradient-text">850+</span> Integrations
            </h2>
            <p className="mt-4 text-zinc-400">
              Connect your agents to any tool in your stack.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {INTEGRATIONS.map((name) => (
              <span
                key={name}
                className="rounded-lg border border-border bg-background px-4 py-2 text-sm text-zinc-300 transition hover:border-primary/40 hover:text-primary"
              >
                {name}
              </span>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-zinc-500">
            …and 826 more via our plugin system
          </p>
        </div>
      </section>

      {/* Self-host vs NanoClaw Comparison */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">
              NanoClaw vs <span className="gradient-text">Plain OpenClaw</span>
            </h2>
            <p className="mt-4 text-zinc-400">
              See what NanoClaw adds on top of the base open-source project.
            </p>
          </div>
          <div className="mx-auto max-w-2xl overflow-hidden rounded-xl border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-surface">
                  <th className="px-6 py-4 text-left font-semibold text-foreground">Feature</th>
                  <th className="px-6 py-4 text-center font-semibold text-primary">NanoClaw</th>
                  <th className="px-6 py-4 text-center font-semibold text-zinc-400">OpenClaw</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr key={row.feature} className="border-b border-border/50 last:border-0">
                    <td className="px-6 py-3 text-zinc-300">{row.feature}</td>
                    <td className="px-6 py-3 text-center">
                      {row.nano ? (
                        <span className="text-success">✓</span>
                      ) : (
                        <span className="text-zinc-600">✗</span>
                      )}
                    </td>
                    <td className="px-6 py-3 text-center">
                      {row.other ? (
                        <span className="text-success">✓</span>
                      ) : (
                        <span className="text-zinc-600">✗</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="border-y border-border bg-surface py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">
              Simple, Transparent <span className="gradient-text">Pricing</span>
            </h2>
            <p className="mt-4 text-zinc-400">
              Start free. Scale as you grow. No hidden fees.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {PRICING.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-xl border p-8 ${
                  plan.highlight
                    ? "border-primary bg-primary/5 glow"
                    : "border-border bg-background"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-bold text-zinc-900">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-zinc-400">{plan.period}</span>
                </div>
                <p className="mt-2 text-sm text-zinc-400">{plan.desc}</p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-zinc-300">
                      <span className="text-success">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/dashboard"
                  className={`mt-8 block rounded-lg px-6 py-3 text-center text-sm font-semibold transition ${
                    plan.highlight
                      ? "bg-primary text-zinc-900 hover:bg-primary-dim"
                      : "border border-border text-foreground hover:bg-surface"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <div className="space-y-3">
            {FAQ.map((item, i) => (
              <div key={i} className="rounded-xl border border-border bg-surface overflow-hidden">
                <button
                  className="flex w-full items-center justify-between px-6 py-4 text-left font-medium transition hover:bg-surface-2"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span>{item.q}</span>
                  <span className="ml-4 text-zinc-500 shrink-0">
                    {openFaq === i ? "−" : "+"}
                  </span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-4 text-sm text-zinc-400 leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gradient CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5 p-12 text-center">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.1),transparent_70%)]" />
            <h2 className="relative text-3xl font-bold md:text-4xl">
              Ready to Deploy Your First Agent?
            </h2>
            <p className="relative mt-4 text-lg text-zinc-400">
              Get started in under 5 minutes. Free forever for up to 3 agents.
            </p>
            <div className="relative mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/dashboard"
                className="rounded-lg bg-primary px-8 py-3 font-semibold text-zinc-900 transition hover:bg-primary-dim"
              >
                Start Free →
              </Link>
              <Link
                href="/pricing"
                className="rounded-lg border border-border px-8 py-3 font-semibold text-foreground transition hover:bg-surface"
              >
                Compare Plans
              </Link>
            </div>
            <div className="relative mt-6 font-mono text-sm text-zinc-500">
              docker compose up -d &nbsp;←&nbsp; That&apos;s it.
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
