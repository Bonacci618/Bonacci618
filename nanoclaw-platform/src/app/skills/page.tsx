"use client";

import { useState } from "react";
import {
  Search,
  Star,
  Download,
  Filter,
  TrendingUp,
  Clock,
  Tag,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Skill {
  name: string;
  displayName: string;
  description: string;
  author: string;
  verified: boolean;
  downloads: string;
  rating: number;
  reviews: number;
  price: string;
  category: string;
  tags: string[];
  updated: string;
}

const categories = [
  "All",
  "Communication",
  "Productivity",
  "Development",
  "Data & Analytics",
  "Sales & Marketing",
  "Finance",
  "Custom",
];

const skills: Skill[] = [
  {
    name: "email-triage",
    displayName: "Email Triage Pro",
    description:
      "Automatically categorize, prioritize, and draft responses for incoming emails. Handles newsletters, urgent flags, and calendar invites.",
    author: "NanoClaw",
    verified: true,
    downloads: "12.4k",
    rating: 4.8,
    reviews: 342,
    price: "Free",
    category: "Communication",
    tags: ["email", "gmail", "outlook", "automation"],
    updated: "2 days ago",
  },
  {
    name: "code-review",
    displayName: "Code Review Agent",
    description:
      "Automated PR reviews with linting, security scanning, and improvement suggestions. Integrates with GitHub, GitLab, and Bitbucket.",
    author: "DevToolsCo",
    verified: true,
    downloads: "22.3k",
    rating: 4.7,
    reviews: 891,
    price: "Free",
    category: "Development",
    tags: ["github", "code", "review", "ci-cd"],
    updated: "5 days ago",
  },
  {
    name: "smart-reply",
    displayName: "Smart Reply",
    description:
      "Context-aware reply drafting for email and messaging. Learns your tone and adapts to different conversation types.",
    author: "NanoClaw",
    verified: true,
    downloads: "15.1k",
    rating: 4.9,
    reviews: 567,
    price: "Free",
    category: "Communication",
    tags: ["email", "messaging", "ai-writing"],
    updated: "1 week ago",
  },
  {
    name: "slack-responder",
    displayName: "Slack Concierge Suite",
    description:
      "Full Slack management: answer questions, route tickets, summarize threads, enforce channel guidelines, and track team sentiment.",
    author: "NanoClaw",
    verified: true,
    downloads: "18.9k",
    rating: 4.8,
    reviews: 445,
    price: "$2.99/mo",
    category: "Communication",
    tags: ["slack", "support", "team", "ticketing"],
    updated: "3 days ago",
  },
  {
    name: "web-research",
    displayName: "Deep Research Agent",
    description:
      "Autonomous web research with source validation, competitor tracking, and structured Notion/Markdown reports.",
    author: "ResearchLab",
    verified: true,
    downloads: "5.6k",
    rating: 4.3,
    reviews: 128,
    price: "$4.99/mo",
    category: "Productivity",
    tags: ["research", "web", "notion", "reports"],
    updated: "1 day ago",
  },
  {
    name: "calendar-manager",
    displayName: "Calendar Autopilot",
    description:
      "Manage calendar conflicts, suggest optimal meeting times, auto-accept/decline based on rules, and send scheduling follow-ups.",
    author: "TimeCraft",
    verified: false,
    downloads: "8.2k",
    rating: 4.6,
    reviews: 234,
    price: "Free",
    category: "Productivity",
    tags: ["calendar", "scheduling", "meetings"],
    updated: "4 days ago",
  },
  {
    name: "crm-sync",
    displayName: "CRM Auto-Sync",
    description:
      "Keep HubSpot, Salesforce, or Pipedrive in sync with email and Slack conversations. Auto-log interactions, update deal stages.",
    author: "SalesStack",
    verified: true,
    downloads: "3.8k",
    rating: 4.5,
    reviews: 89,
    price: "$6.99/mo",
    category: "Sales & Marketing",
    tags: ["crm", "hubspot", "salesforce", "sales"],
    updated: "1 week ago",
  },
  {
    name: "etl-runner",
    displayName: "ETL Pipeline Runner",
    description:
      "Schedule and run data transformations. Process CSVs, sync databases, generate analytics reports, and alert on anomalies.",
    author: "DataFlowIO",
    verified: true,
    downloads: "2.1k",
    rating: 4.4,
    reviews: 56,
    price: "$3.99/mo",
    category: "Data & Analytics",
    tags: ["etl", "data", "postgres", "analytics"],
    updated: "6 days ago",
  },
  {
    name: "invoice-processor",
    displayName: "Invoice Processor",
    description:
      "Extract data from invoices (PDF, email), categorize expenses, sync to QuickBooks/Xero, and flag anomalies.",
    author: "FinOps",
    verified: true,
    downloads: "4.2k",
    rating: 4.6,
    reviews: 167,
    price: "$5.99/mo",
    category: "Finance",
    tags: ["invoices", "finance", "quickbooks", "expenses"],
    updated: "3 days ago",
  },
  {
    name: "social-scheduler",
    displayName: "Social Media Scheduler",
    description:
      "Draft, schedule, and post to Twitter/X, LinkedIn, and Bluesky. Includes content calendar and engagement analytics.",
    author: "ContentPilot",
    verified: false,
    downloads: "6.7k",
    rating: 4.2,
    reviews: 201,
    price: "$3.99/mo",
    category: "Sales & Marketing",
    tags: ["social", "twitter", "linkedin", "scheduling"],
    updated: "2 days ago",
  },
  {
    name: "pr-summary",
    displayName: "PR Summary Bot",
    description:
      "Auto-generate concise PR summaries, changelog entries, and release notes from Git diffs and commit messages.",
    author: "DevToolsCo",
    verified: true,
    downloads: "9.4k",
    rating: 4.7,
    reviews: 312,
    price: "Free",
    category: "Development",
    tags: ["github", "pr", "changelog", "devtools"],
    updated: "1 week ago",
  },
  {
    name: "meeting-notes",
    displayName: "Meeting Notes AI",
    description:
      "Transcribe meetings, generate structured notes with action items, and auto-distribute summaries to attendees.",
    author: "MeetFlow",
    verified: true,
    downloads: "11.2k",
    rating: 4.8,
    reviews: 489,
    price: "$4.99/mo",
    category: "Productivity",
    tags: ["meetings", "notes", "transcription", "action-items"],
    updated: "5 days ago",
  },
];

export default function SkillsMarketplace() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"popular" | "recent" | "rating">(
    "popular"
  );

  const filteredSkills = skills
    .filter(
      (s) =>
        (selectedCategory === "All" || s.category === selectedCategory) &&
        (searchQuery === "" ||
          s.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.tags.some((t) =>
            t.toLowerCase().includes(searchQuery.toLowerCase())
          ))
    )
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "recent") return 0;
      return (
        parseFloat(b.downloads.replace("k", "")) -
        parseFloat(a.downloads.replace("k", ""))
      );
    });

  return (
    <div className="section-padding">
      <div className="container-wide mx-auto">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="badge mb-4">Marketplace</div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Discover <span className="gradient-text">Skills</span>
          </h1>
          <p className="mt-4 text-lg text-white/50">
            Browse, install, and monetize OpenClaw skills. Extend your
            agents with community-built automation.
          </p>
        </div>

        {/* Search and filters */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills by name, description, or tag..."
              className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white placeholder-white/30 outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/25"
            />
          </div>
          <div className="flex items-center gap-2">
            {(["popular", "recent", "rating"] as const).map((sort) => (
              <button
                key={sort}
                onClick={() => setSortBy(sort)}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg border px-3 py-2.5 text-xs font-medium transition-colors",
                  sortBy === sort
                    ? "border-brand-500/50 bg-brand-500/10 text-brand-300"
                    : "border-white/10 text-white/40 hover:text-white/70"
                )}
              >
                {sort === "popular" && <TrendingUp className="h-3 w-3" />}
                {sort === "recent" && <Clock className="h-3 w-3" />}
                {sort === "rating" && <Star className="h-3 w-3" />}
                {sort.charAt(0).toUpperCase() + sort.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm transition-colors",
                selectedCategory === cat
                  ? "bg-brand-500/20 text-brand-300 border border-brand-500/30"
                  : "border border-white/10 text-white/50 hover:border-white/20 hover:text-white/70"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="group rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-all hover:border-white/20 hover:bg-white/[0.04]"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{skill.displayName}</h3>
                    {skill.verified && (
                      <span className="rounded-full bg-brand-500/20 px-1.5 py-0.5 text-[9px] font-semibold text-brand-300">
                        VERIFIED
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-white/40">
                    by {skill.author}
                  </p>
                </div>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-xs font-semibold",
                    skill.price === "Free"
                      ? "bg-green-500/10 text-green-400"
                      : "bg-accent-500/10 text-accent-400"
                  )}
                >
                  {skill.price}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-white/50 line-clamp-2">
                {skill.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {skill.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="flex items-center gap-1 rounded bg-white/5 px-2 py-0.5 text-[10px] text-white/40"
                  >
                    <Tag className="h-2.5 w-2.5" />
                    {tag}
                  </span>
                ))}
                {skill.tags.length > 3 && (
                  <span className="rounded bg-white/5 px-2 py-0.5 text-[10px] text-white/30">
                    +{skill.tags.length - 3}
                  </span>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-4">
                <div className="flex items-center gap-4 text-xs text-white/30">
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                    <span className="text-white/60">{skill.rating}</span>
                    <span>({skill.reviews})</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Download className="h-3 w-3" />
                    {skill.downloads}
                  </span>
                </div>
                <button className="flex items-center gap-1 rounded-lg bg-brand-500/10 px-3 py-1.5 text-xs font-medium text-brand-300 transition-colors hover:bg-brand-500/20">
                  Install
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Monetization CTA */}
        <div className="mt-16 rounded-xl border border-accent-500/20 bg-gradient-to-r from-accent-500/5 to-brand-500/5 p-8 text-center">
          <h2 className="text-2xl font-bold">
            Built a skill?{" "}
            <span className="gradient-text">Monetize it.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/50">
            Publish your OpenClaw skills to the marketplace and earn 80% of
            every sale. We handle hosting, payments, and user management.
          </p>
          <button className="btn-primary mt-6 gap-2 text-sm">
            Publish a Skill
            <ExternalLink className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
