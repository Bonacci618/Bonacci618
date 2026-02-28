"use client";

import { Check, X } from "lucide-react";

const comparisons = [
  {
    aspect: "Setup time",
    traditional: "Hours to days",
    nanoclaw: "30 seconds",
  },
  {
    aspect: "Infrastructure management",
    traditional: "You manage servers, SSL, updates",
    nanoclaw: "Fully managed",
  },
  {
    aspect: "Container isolation",
    traditional: "DIY security hardening",
    nanoclaw: "Built-in per-tenant isolation",
  },
  {
    aspect: "GDPR compliance",
    traditional: "Your responsibility",
    nanoclaw: "Included with DPA",
  },
  {
    aspect: "Auto-scaling",
    traditional: "Configure yourself",
    nanoclaw: "Elastic burst capacity",
  },
  {
    aspect: "SSL certificates",
    traditional: "Manual Let's Encrypt setup",
    nanoclaw: "Automatic provisioning",
  },
  {
    aspect: "Terminal access",
    traditional: "SSH setup required",
    nanoclaw: "Web terminal built in",
  },
  {
    aspect: "Multi-agent management",
    traditional: "Custom tooling needed",
    nanoclaw: "Dashboard included",
  },
  {
    aspect: "Skill marketplace",
    traditional: "Not available",
    nanoclaw: "Browse & monetize skills",
  },
  {
    aspect: "Starting price",
    traditional: "$5-20/mo + your time",
    nanoclaw: "$3.99/mo all-inclusive",
  },
];

export function Comparison() {
  return (
    <section className="section-padding">
      <div className="container-narrow mx-auto">
        <div className="mx-auto max-w-2xl text-center">
          <div className="badge mb-4">Why NanoClaw</div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Self-hosting vs{" "}
            <span className="gradient-text">NanoClaw</span>
          </h2>
          <p className="mt-4 text-lg text-white/50">
            Stop spending weekends on DevOps. We handle the infrastructure
            so you can focus on building with your agent.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-xl border border-white/10">
          <div className="grid grid-cols-3 border-b border-white/10 bg-white/5">
            <div className="p-4 text-sm font-medium text-white/50" />
            <div className="border-l border-white/10 p-4 text-center text-sm font-medium text-white/50">
              Traditional Self-Host
            </div>
            <div className="border-l border-white/10 bg-brand-500/10 p-4 text-center text-sm font-semibold text-brand-300">
              NanoClaw
            </div>
          </div>

          {comparisons.map((row, i) => (
            <div
              key={row.aspect}
              className={`grid grid-cols-3 ${i < comparisons.length - 1 ? "border-b border-white/5" : ""}`}
            >
              <div className="p-4 text-sm font-medium text-white/70">
                {row.aspect}
              </div>
              <div className="flex items-center justify-center border-l border-white/5 p-4 text-center text-sm text-white/40">
                {row.traditional}
              </div>
              <div className="flex items-center justify-center border-l border-white/5 bg-brand-500/5 p-4 text-center text-sm text-white/70">
                <Check className="mr-2 h-4 w-4 text-green-400 flex-shrink-0" />
                {row.nanoclaw}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
