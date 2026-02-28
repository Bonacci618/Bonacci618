"use client";

import Link from "next/link";
import { Check, Zap, Building2, Rocket } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$3.99",
    period: "/mo",
    description: "Perfect for personal projects and experimentation.",
    icon: Zap,
    features: [
      "1 OpenClaw instance",
      "2 vCPU / 4 GB RAM",
      "SSL included",
      "Web terminal access",
      "Community support",
      "EU region hosting",
      "500 MB persistent storage",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Pro",
    price: "$9.99",
    period: "/mo",
    description: "For power users who need more agents and integrations.",
    icon: Rocket,
    features: [
      "Up to 5 OpenClaw instances",
      "4 vCPU / 8 GB RAM each",
      "SSL + custom domains",
      "Full terminal + dashboard",
      "Priority support",
      "Multi-region (EU/US)",
      "5 GB persistent storage",
      "Skill monetization (80/20 split)",
      "Agent orchestration dashboard",
      "Heartbeat scheduler",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For teams with compliance and scale requirements.",
    icon: Building2,
    features: [
      "Unlimited instances",
      "Custom resource allocation",
      "SSO / SAML",
      "Dedicated infrastructure",
      "24/7 support + SLA",
      "DPA + custom compliance",
      "Unlimited storage",
      "White-label options",
      "Audit logs + RBAC",
      "On-premise deployment option",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="section-padding relative">
      <div className="absolute right-0 top-0">
        <div className="h-[400px] w-[400px] rounded-full bg-brand-500/5 blur-[100px]" />
      </div>

      <div className="container-wide relative mx-auto">
        <div className="mx-auto max-w-2xl text-center">
          <div className="badge mb-4">Pricing</div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Simple,{" "}
            <span className="gradient-text">transparent pricing</span>
          </h2>
          <p className="mt-4 text-lg text-white/50">
            Start free, scale as you grow. No hidden fees. Cancel anytime.
            BYOK &mdash; bring your own API keys.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-xl border p-8 transition-all ${
                plan.popular
                  ? "border-brand-500/50 bg-brand-500/5 glow-blue"
                  : "border-white/10 bg-white/[0.02] hover:border-white/20"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                  <plan.icon className="h-5 w-5 text-brand-400" />
                </div>
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="mt-1 text-sm text-white/50">
                  {plan.description}
                </p>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-extrabold">{plan.price}</span>
                <span className="text-white/50">{plan.period}</span>
              </div>

              <ul className="mb-8 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-white/60"
                  >
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-400" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="/dashboard"
                className={`block w-full rounded-lg py-3 text-center text-sm font-semibold transition-all ${
                  plan.popular
                    ? "bg-brand-500 text-white hover:bg-brand-400"
                    : "border border-white/20 text-white hover:border-white/40 hover:bg-white/5"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-white/30">
          All plans include automatic SSL, EU hosting, and 10-day free trial.
          You bring your own LLM API keys.
        </p>
      </div>
    </section>
  );
}
