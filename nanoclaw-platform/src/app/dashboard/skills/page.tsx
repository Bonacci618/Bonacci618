"use client";

import { useState } from "react";
import Link from "next/link";

const INSTALLED_SKILLS = [
  { name: "Web Search", version: "2.1.0", latestVersion: "2.1.0", author: "NanoClaw", agents: ["research-agent"], status: "Up to date" as const, enabled: true },
  { name: "Code Review", version: "1.8.2", latestVersion: "1.9.0", author: "DevTools Co", agents: ["code-reviewer"], status: "Update available" as const, enabled: true },
  { name: "Summarizer", version: "3.0.1", latestVersion: "3.0.1", author: "NanoClaw", agents: ["research-agent", "doc-writer"], status: "Up to date" as const, enabled: true },
  { name: "Slack Connector", version: "2.4.0", latestVersion: "2.4.0", author: "IntegrationHub", agents: ["slack-bot"], status: "Up to date" as const, enabled: true },
  { name: "GitHub Actions", version: "1.5.3", latestVersion: "1.6.0", author: "NanoClaw", agents: ["code-reviewer", "security-scanner"], status: "Update available" as const, enabled: true },
  { name: "PDF Parser", version: "1.2.0", latestVersion: "1.2.0", author: "DocTools", agents: ["doc-writer"], status: "Up to date" as const, enabled: false },
  { name: "Vulnerability Scanner", version: "2.0.0", latestVersion: "2.0.0", author: "SecOps Team", agents: ["security-scanner"], status: "Up to date" as const, enabled: true },
  { name: "SQL Query Builder", version: "1.1.0", latestVersion: "1.1.0", author: "DataForge", agents: ["data-pipeline"], status: "Up to date" as const, enabled: true },
];

export default function DashboardSkillsPage() {
  const [skills, setSkills] = useState(INSTALLED_SKILLS);

  const toggleSkill = (name: string) => {
    setSkills((prev) =>
      prev.map((s) => (s.name === name ? { ...s, enabled: !s.enabled } : s))
    );
  };

  const updatable = skills.filter((s) => s.status === "Update available");

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold">Installed Skills</h1>
        <Link
          href="/skills"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-zinc-900 hover:bg-primary-dim text-center"
        >
          Browse Marketplace
        </Link>
      </div>

      {/* Update Banner */}
      {updatable.length > 0 && (
        <div className="mb-6 flex items-center justify-between rounded-xl border border-warning/30 bg-warning/5 p-4">
          <div className="flex items-center gap-3">
            <span className="text-warning text-lg">⚠</span>
            <span className="text-sm text-zinc-300">
              {updatable.length} skill{updatable.length > 1 ? "s" : ""} {updatable.length > 1 ? "have" : "has"} updates available
            </span>
          </div>
          <button className="rounded-lg bg-warning/10 px-3 py-1.5 text-xs font-medium text-warning hover:bg-warning/20">
            Update All
          </button>
        </div>
      )}

      {/* Skills List */}
      <div className="space-y-3">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="rounded-xl border border-border bg-surface p-5 transition hover:border-zinc-600"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h3 className="font-semibold">{skill.name}</h3>
                  <span className="rounded-md bg-surface-2 px-2 py-0.5 font-mono text-xs text-zinc-500">
                    v{skill.version}
                  </span>
                  {skill.status === "Update available" && (
                    <span className="rounded-md bg-warning/10 px-2 py-0.5 text-xs text-warning">
                      v{skill.latestVersion} available
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-zinc-500">by {skill.author}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {skill.agents.map((agent) => (
                    <span key={agent} className="rounded-md bg-primary/10 px-2 py-0.5 font-mono text-xs text-primary">
                      {agent}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                {skill.status === "Update available" && (
                  <button className="rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20">
                    Update
                  </button>
                )}
                <button
                  onClick={() => toggleSkill(skill.name)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    skill.enabled ? "bg-primary" : "bg-border"
                  }`}
                >
                  <div
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                      skill.enabled ? "translate-x-5.5" : "translate-x-0.5"
                    }`}
                  />
                </button>
                <button className="rounded-lg bg-danger/10 px-3 py-1.5 text-xs font-medium text-danger hover:bg-danger/20">
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-surface p-5 text-center">
          <p className="text-2xl font-bold text-primary">{skills.length}</p>
          <p className="text-sm text-zinc-400">Installed Skills</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5 text-center">
          <p className="text-2xl font-bold text-success">{skills.filter((s) => s.enabled).length}</p>
          <p className="text-sm text-zinc-400">Active</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5 text-center">
          <p className="text-2xl font-bold text-warning">{updatable.length}</p>
          <p className="text-sm text-zinc-400">Updates Available</p>
        </div>
      </div>
    </div>
  );
}
