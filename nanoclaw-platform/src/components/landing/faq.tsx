"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What is NanoClaw?",
    a: "NanoClaw is a managed OpenClaw hosting platform. We provision isolated, containerized OpenClaw instances with full terminal access, agent orchestration, and a skill marketplace — all GDPR compliant by default.",
  },
  {
    q: "What is OpenClaw?",
    a: "OpenClaw is an open-source autonomous AI agent that runs on your infrastructure. It connects to messaging apps (WhatsApp, Telegram, Slack), executes terminal commands, manages files, browses the web, and handles email. NanoClaw hosts it for you.",
  },
  {
    q: "Do I need my own API keys?",
    a: "Yes, NanoClaw is BYOK (Bring Your Own Keys). You provide your LLM API keys (OpenAI, Anthropic, local models, etc.) and we handle the infrastructure. This gives you full control over model choice and costs.",
  },
  {
    q: "How is my data protected under GDPR?",
    a: "All data is processed exclusively in EU regions (eu-west-1 by default). We include a Data Processing Agreement (DPA), support right-to-erasure requests, maintain audit logs, and use per-tenant container isolation. No data crosses EU borders.",
  },
  {
    q: "Can I monetize skills I build?",
    a: "Yes! Our skill marketplace lets you publish and sell skills. You keep 80% of revenue; we handle hosting, payments, and user management. Skills use the portable OpenClaw skill format.",
  },
  {
    q: "What happens if my agent runs up a huge API bill?",
    a: "NanoClaw includes usage alerts at 70% and 90% of your configured limits, plus the option to set hard caps. We strongly recommend setting spending limits on your LLM API accounts.",
  },
  {
    q: "Can I migrate from another OpenClaw host?",
    a: "Yes. Export your OpenClaw data (memory, skills, config) from your current provider and import it into your NanoClaw instance. We provide migration guides for all major providers.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes, all plans include a 10-day free trial with full functionality. No credit card required for Starter plan trials.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="section-padding">
      <div className="container-narrow mx-auto">
        <div className="mx-auto max-w-2xl text-center">
          <div className="badge mb-4">FAQ</div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>

        <div className="mx-auto mt-12 max-w-3xl divide-y divide-white/5">
          {faqs.map((faq, i) => (
            <div key={i} className="py-5">
              <button
                className="flex w-full items-center justify-between text-left"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="pr-4 font-medium text-white/80">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`h-5 w-5 flex-shrink-0 text-white/40 transition-transform ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === i && (
                <p className="mt-3 text-sm leading-relaxed text-white/50">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
