"use client";

import Link from "next/link";
import { ArrowRight, Terminal, Shield, Globe } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16">
      {/* Background effects */}
      <div className="absolute inset-0 bg-hero-gradient opacity-50" />
      <div className="absolute left-1/2 top-0 -translate-x-1/2">
        <div className="h-[600px] w-[900px] rounded-full bg-brand-500/10 blur-[120px]" />
      </div>
      <div className="absolute right-0 top-1/3">
        <div className="h-[400px] w-[400px] rounded-full bg-accent-500/8 blur-[100px]" />
      </div>

      <div className="container-wide relative mx-auto px-4 pb-20 pt-20 sm:px-6 md:pb-32 md:pt-28 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex animate-in items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/10 px-4 py-1.5 text-sm text-brand-300">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400 animate-pulse" />
            Now with GDPR-compliant EU hosting
          </div>

          <h1 className="animate-in text-balance text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Your own{" "}
            <span className="gradient-text">OpenClaw instance</span>
            <br />
            in 30 seconds
          </h1>

          <p className="mx-auto mt-6 max-w-2xl animate-in-delay-1 text-lg leading-relaxed text-white/60 md:text-xl">
            Managed hosting, agent orchestration dashboard, and skill
            marketplace &mdash; all with enterprise-grade security and
            GDPR compliance. No setup. No DevOps. Just your AI, working.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex animate-in-delay-2 flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/dashboard" className="btn-primary gap-2 text-base">
              Launch Your Instance
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/skills" className="btn-secondary gap-2 text-base">
              Browse Skills
            </Link>
          </div>

          {/* Trust signals */}
          <div className="mt-12 flex animate-in-delay-3 flex-wrap items-center justify-center gap-6 text-sm text-white/40">
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4" />
              Full terminal access
            </div>
            <div className="h-4 w-px bg-white/10" />
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              SOC 2 & GDPR ready
            </div>
            <div className="h-4 w-px bg-white/10" />
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              850+ app integrations
            </div>
          </div>
        </div>

        {/* Terminal mockup */}
        <div className="mx-auto mt-16 max-w-3xl animate-in-delay-3">
          <div className="terminal-window glow-blue">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500/80" />
              <div className="terminal-dot bg-yellow-500/80" />
              <div className="terminal-dot bg-green-500/80" />
              <span className="ml-2 text-xs text-white/40 font-mono">
                nanoclaw ~ instance-01
              </span>
            </div>
            <div className="p-5 font-mono text-sm leading-relaxed">
              <div className="text-white/50">
                <span className="text-brand-400">$</span> nanoclaw deploy
                --region eu-west-1
              </div>
              <div className="mt-2 text-green-400">
                &#10003; Instance provisioned in 4.2s
              </div>
              <div className="text-green-400">
                &#10003; SSL certificate issued
              </div>
              <div className="text-green-400">
                &#10003; OpenClaw v3.2.1 installed
              </div>
              <div className="text-green-400">
                &#10003; Agent heartbeat active
              </div>
              <div className="mt-2 text-white/50">
                <span className="text-brand-400">$</span> nanoclaw status
              </div>
              <div className="mt-1 text-white/70">
                Instance:{" "}
                <span className="text-brand-300">nc-a1b2c3.nanoclaw.io</span>
              </div>
              <div className="text-white/70">
                Status:{" "}
                <span className="text-green-400 font-semibold">running</span>
              </div>
              <div className="text-white/70">
                Region: <span className="text-white/50">eu-west-1 (GDPR)</span>
              </div>
              <div className="text-white/70">
                Uptime: <span className="text-white/50">99.97%</span>
              </div>
              <div className="mt-2 text-white/50">
                <span className="text-brand-400">$</span>{" "}
                <span className="animate-pulse">_</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
