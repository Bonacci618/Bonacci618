"use client";

import Link from "next/link";
import { Store, ExternalLink, Plus, Download, Star } from "lucide-react";

const installedSkills = [
  {
    name: "email-triage",
    version: "2.1.0",
    author: "nanoclaw",
    downloads: "12.4k",
    rating: 4.8,
    agent: "Inbox Manager",
  },
  {
    name: "calendar-manager",
    version: "1.4.2",
    author: "community",
    downloads: "8.2k",
    rating: 4.6,
    agent: "Inbox Manager",
  },
  {
    name: "smart-reply",
    version: "3.0.1",
    author: "nanoclaw",
    downloads: "15.1k",
    rating: 4.9,
    agent: "Inbox Manager",
  },
  {
    name: "code-review",
    version: "2.8.0",
    author: "community",
    downloads: "22.3k",
    rating: 4.7,
    agent: "Code Reviewer",
  },
  {
    name: "slack-responder",
    version: "4.1.0",
    author: "nanoclaw",
    downloads: "18.9k",
    rating: 4.8,
    agent: "Slack Concierge",
  },
  {
    name: "web-research",
    version: "1.0.3",
    author: "community",
    downloads: "5.6k",
    rating: 4.3,
    agent: "Research Agent",
  },
];

export default function DashboardSkillsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Installed Skills</h1>
          <p className="mt-1 text-sm text-white/50">
            Manage skills installed on your agents
          </p>
        </div>
        <Link href="/skills" className="btn-primary gap-2 text-sm">
          <Store className="h-4 w-4" />
          Browse Marketplace
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {installedSkills.map((skill) => (
          <div
            key={skill.name}
            className="rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-all hover:border-white/20"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold font-mono text-sm">
                  {skill.name}
                </h3>
                <p className="mt-0.5 text-xs text-white/40">
                  v{skill.version} &middot; by {skill.author}
                </p>
              </div>
              <div className="flex items-center gap-1 text-xs text-amber-400">
                <Star className="h-3 w-3 fill-amber-400" />
                {skill.rating}
              </div>
            </div>
            <div className="mt-3 flex items-center gap-3 text-xs text-white/30">
              <span className="flex items-center gap-1">
                <Download className="h-3 w-3" />
                {skill.downloads}
              </span>
              <span>Assigned to: {skill.agent}</span>
            </div>
            <div className="mt-4 flex gap-2">
              <button className="flex-1 rounded-lg border border-white/10 py-1.5 text-xs text-white/60 hover:bg-white/5">
                Update
              </button>
              <button className="flex-1 rounded-lg border border-red-500/20 py-1.5 text-xs text-red-400/60 hover:bg-red-500/5">
                Remove
              </button>
            </div>
          </div>
        ))}

        <Link
          href="/skills"
          className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 p-5 text-white/30 transition-colors hover:border-white/20 hover:text-white/50"
        >
          <Plus className="mb-2 h-6 w-6" />
          <span className="text-sm">Add Skill</span>
        </Link>
      </div>
    </div>
  );
}
