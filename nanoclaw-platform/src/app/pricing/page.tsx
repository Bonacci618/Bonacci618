"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

const PLANS = [
  {
    name: "Starter",
    price: "Free",
    period: "forever",
    desc: "Perfect for getting started with AI agents",
    features: [
      "Up to 3 agents",
      "Community support (Discord)",
      "Basic dashboard",
      "1 GB storage",
      "Docker Compose deployment",
      "Single-node only",
      "Basic analytics",
    ],
    notIncluded: ["Kubernetes deploy", "GDPR tools", "Priority support", "Budget alerts"],
    cta: "Get Started Free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "€49",
    period: "/month",
    desc: "For teams building production AI workflows",
    features: [
      "Unlimited agents",
      "Priority email support",
      "Full analytics dashboard",
      "50 GB storage",
      "Kubernetes deployment",
      "GDPR compliance tools",
      "Skill marketplace access",
      "Budget alerts & reports",
      "Multi-node clustering",
      "API access",
    ],
    notIncluded: ["Dedicated support engineer", "Custom SLA"],
    cta: "Start 14-Day Free Trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For organizations with advanced security and scale needs",
    features: [
      "Everything in Pro",
      "Dedicated support engineer",
      "Custom SLA (99.9%+)",
      "Unlimited storage",
      "Multi-region deployment",
      "SSO / SAML / OIDC",
      "Advanced audit logging",
      "Custom integrations",
      "On-premise deployment",
      "Security review & pentest",
    ],
    notIncluded: [],
    cta: "Contact Sales",
    highlight: false,
  },
];

const FAQ = [
  {
    q: "Is there a free trial for Pro?",
    a: "Yes! Pro comes with a 14-day free trial. No credit card required. You can downgrade to Starter at any time.",
  },
  {
    q: "Can I switch plans at any time?",
    a: "Yes, you can upgrade or downgrade at any time. When upgrading, you'll be prorated for the remaining billing period. When downgrading, the change takes effect at the next billing cycle.",
  },
  {
    q: "Do I need to pay to self-host?",
    a: "No! NanoClaw is open-source and free to self-host. The Starter plan is free forever. You only pay for Pro/Enterprise features like advanced analytics, GDPR tools, and priority support.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit cards (Visa, Mastercard, Amex), SEPA direct debit, and bank transfers for Enterprise plans. All payments are processed securely via Stripe.",
  },
  {
    q: "Is there a discount for annual billing?",
    a: "Yes! Annual billing saves you 20%. Pro is €39/month when billed annually (€468/year instead of €588/year).",
  },
  {
    q: "What's included in GDPR compliance tools?",
    a: "DPA template generation, right-to-erasure request pipeline, data export tools, EU-only data residency configuration, audit logging, and sub-processor registry management.",
  },
];

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const getPrice = (plan: typeof PLANS[0]) => {
    if (plan.price === "Free" || plan.price === "Custom") return plan.price;
    return annual ? "€39" : "€49";
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 pt-28 pb-20">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">
            Simple, Transparent <span className="gradient-text">Pricing</span>
          </h1>
          <p className="mt-4 text-lg text-zinc-400">
            Start free. Scale as you grow. No hidden fees, ever.
          </p>

          {/* Billing Toggle */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <span className={`text-sm ${!annual ? "text-foreground" : "text-zinc-500"}`}>Monthly</span>
            <button
              onClick={() => setAnnual(!annual)}
              className={`relative h-6 w-11 rounded-full transition ${annual ? "bg-primary" : "bg-border"}`}
            >
              <div
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                  annual ? "translate-x-5.5" : "translate-x-0.5"
                }`}
              />
            </button>
            <span className={`text-sm ${annual ? "text-foreground" : "text-zinc-500"}`}>
              Annual <span className="text-success text-xs">Save 20%</span>
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-xl border p-8 ${
                plan.highlight ? "border-primary bg-primary/5 glow" : "border-border bg-surface"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-bold text-zinc-900">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold">{getPrice(plan)}</span>
                <span className="text-zinc-400">{plan.period}</span>
              </div>
              <p className="mt-2 text-sm text-zinc-400">{plan.desc}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-zinc-300">
                    <span className="text-success">✓</span> {f}
                  </li>
                ))}
                {plan.notIncluded.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-zinc-600">
                    <span>✗</span> {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/dashboard"
                className={`mt-8 block rounded-lg px-6 py-3 text-center text-sm font-semibold transition ${
                  plan.highlight
                    ? "bg-primary text-zinc-900 hover:bg-primary-dim"
                    : "border border-border text-foreground hover:bg-surface-2"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-20">
          <h2 className="mb-8 text-center text-2xl font-bold">
            Pricing <span className="gradient-text">FAQ</span>
          </h2>
          <div className="mx-auto max-w-3xl space-y-3">
            {FAQ.map((item, i) => (
              <div key={i} className="rounded-xl border border-border bg-surface overflow-hidden">
                <button
                  className="flex w-full items-center justify-between px-6 py-4 text-left font-medium transition hover:bg-surface-2"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span>{item.q}</span>
                  <span className="ml-4 text-zinc-500 shrink-0">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-4 text-sm text-zinc-400 leading-relaxed">{item.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
