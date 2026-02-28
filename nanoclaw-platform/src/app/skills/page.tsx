"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const CATEGORIES = ["All", "Productivity", "Development", "Data", "Communication", "AI/ML", "Security"];
const SORT_OPTIONS = ["Popular", "Recent", "Rating"];

const SKILLS = [
  { name: "Web Search", category: "Productivity", author: "NanoClaw", installs: 12400, rating: 4.9, desc: "Search the web and return structured results. Supports Google, Bing, and DuckDuckGo.", updated: "2 days ago", free: true },
  { name: "Code Review", category: "Development", author: "DevTools Co", installs: 8900, rating: 4.8, desc: "Automated code review with security scanning, style checking, and performance suggestions.", updated: "1 week ago", free: true },
  { name: "Summarizer", category: "AI/ML", author: "NanoClaw", installs: 7600, rating: 4.7, desc: "Summarize documents, articles, and conversations. Supports 30+ languages.", updated: "3 days ago", free: true },
  { name: "Slack Connector", category: "Communication", author: "IntegrationHub", installs: 6200, rating: 4.6, desc: "Send and receive messages, manage channels, and automate workflows in Slack.", updated: "5 days ago", free: true },
  { name: "SQL Query Builder", category: "Data", author: "DataForge", installs: 5400, rating: 4.5, desc: "Generate and execute SQL queries from natural language. Supports PostgreSQL, MySQL, SQLite.", updated: "1 week ago", free: false },
  { name: "GitHub Actions", category: "Development", author: "NanoClaw", installs: 5100, rating: 4.7, desc: "Trigger workflows, manage PRs, create issues, and automate your GitHub pipeline.", updated: "4 days ago", free: true },
  { name: "PDF Parser", category: "Data", author: "DocTools", installs: 4800, rating: 4.4, desc: "Extract text, tables, and images from PDF documents with high accuracy.", updated: "2 weeks ago", free: true },
  { name: "Email Sender", category: "Communication", author: "MailForge", installs: 4200, rating: 4.3, desc: "Send templated emails via SMTP, SendGrid, or Mailgun with tracking.", updated: "1 week ago", free: false },
  { name: "Image Generator", category: "AI/ML", author: "CreativeAI", installs: 3900, rating: 4.6, desc: "Generate images using DALL-E, Stable Diffusion, or Midjourney APIs.", updated: "3 days ago", free: false },
  { name: "Vulnerability Scanner", category: "Security", author: "SecOps Team", installs: 3100, rating: 4.8, desc: "Scan code and dependencies for known vulnerabilities. CVE database updated daily.", updated: "1 day ago", free: true },
  { name: "Calendar Manager", category: "Productivity", author: "TimeTools", installs: 2800, rating: 4.2, desc: "Create, update, and query calendar events across Google Calendar and Outlook.", updated: "2 weeks ago", free: true },
  { name: "Data Visualizer", category: "Data", author: "ChartLab", installs: 2400, rating: 4.5, desc: "Generate charts and graphs from data. Supports bar, line, pie, scatter, and more.", updated: "5 days ago", free: false },
];

export default function SkillsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("Popular");

  const filtered = SKILLS
    .filter((s) => category === "All" || s.category === category)
    .filter((s) => s.name.toLowerCase().includes(search.toLowerCase()) || s.desc.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === "Popular") return b.installs - a.installs;
      if (sort === "Rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 pt-28 pb-20">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">
            Skills <span className="gradient-text">Marketplace</span>
          </h1>
          <p className="mt-4 text-zinc-400">Browse, install, and extend your agents with community-built skills.</p>
        </div>

        {/* Search & Filters */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <input
            type="text"
            placeholder="Search skills..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-lg border border-border bg-surface px-4 py-2 text-sm text-foreground placeholder:text-zinc-500 focus:border-primary focus:outline-none sm:w-80"
          />
          <div className="flex items-center gap-4">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
            >
              {SORT_OPTIONS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                category === c
                  ? "bg-primary text-zinc-900"
                  : "border border-border text-zinc-400 hover:text-foreground hover:border-zinc-500"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((skill) => (
            <div
              key={skill.name}
              className="flex flex-col rounded-xl border border-border bg-surface p-6 transition hover:border-primary/40"
            >
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-lg font-semibold">{skill.name}</h3>
                {!skill.free && (
                  <span className="rounded-full bg-accent/20 px-2 py-0.5 text-xs text-accent">Premium</span>
                )}
              </div>
              <p className="mb-4 flex-1 text-sm text-zinc-400">{skill.desc}</p>
              <div className="mb-4 flex items-center gap-4 text-xs text-zinc-500">
                <span>by {skill.author}</span>
                <span>★ {skill.rating}</span>
                <span>{skill.installs.toLocaleString()} installs</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-zinc-500">Updated {skill.updated}</span>
                <button className="rounded-lg bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary transition hover:bg-primary/20">
                  Install
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-20 text-center text-zinc-500">No skills found matching your criteria.</div>
        )}

        {/* Monetization CTA */}
        <div className="mt-16 rounded-2xl border border-accent/30 bg-accent/5 p-8 text-center">
          <h2 className="text-2xl font-bold">Build & Sell Your Own Skills</h2>
          <p className="mt-2 text-zinc-400">
            Create custom agent skills and monetize them on the NanoClaw marketplace.
            Reach thousands of users and set your own pricing.
          </p>
          <button className="mt-6 rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-zinc-900 transition hover:bg-accent/80">
            Start Building →
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
