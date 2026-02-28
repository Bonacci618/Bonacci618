"use client";

import { useState } from "react";

const API_KEYS = [
  { provider: "OpenAI", key: "sk-proj-...a4Xm", status: "Active", added: "2026-01-15" },
  { provider: "Anthropic", key: "sk-ant-...j9Qp", status: "Active", added: "2026-01-15" },
  { provider: "Google AI", key: "AIza...8vWn", status: "Active", added: "2026-02-01" },
  { provider: "Mistral", key: "", status: "Not configured", added: "" },
  { provider: "Cohere", key: "", status: "Not configured", added: "" },
];

export default function SettingsPage() {
  const [alerts, setAlerts] = useState({
    budget: true,
    agentDown: true,
    highCpu: true,
    securityEvent: true,
    weeklyReport: false,
  });

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Settings</h1>

      <div className="space-y-6">
        {/* Instance Configuration */}
        <div className="rounded-xl border border-border bg-surface p-6">
          <h2 className="mb-4 font-semibold">Instance Configuration</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm text-zinc-400">Instance Name</label>
              <input
                type="text"
                defaultValue="nanoclaw-instance-eu-01"
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-mono focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm text-zinc-400">Region</label>
              <select className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none">
                <option>EU West (Frankfurt, DE)</option>
                <option>EU Central (Helsinki, FI)</option>
                <option>EU South (Falkenstein, DE)</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm text-zinc-400">Max Agents</label>
              <input
                type="number"
                defaultValue="25"
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm text-zinc-400">Default Container Memory</label>
              <select className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none">
                <option>128 MB</option>
                <option>256 MB</option>
                <option>512 MB</option>
                <option>1 GB</option>
              </select>
            </div>
          </div>
          <button className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-zinc-900 hover:bg-primary-dim">
            Save Configuration
          </button>
        </div>

        {/* BYOK API Keys */}
        <div className="rounded-xl border border-border bg-surface p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">API Keys (BYOK)</h2>
            <button className="rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20">
              + Add Key
            </button>
          </div>
          <div className="space-y-3">
            {API_KEYS.map((key) => (
              <div key={key.provider} className="flex items-center justify-between rounded-lg border border-border bg-background p-4">
                <div className="flex items-center gap-4">
                  <div>
                    <h3 className="text-sm font-medium">{key.provider}</h3>
                    {key.key ? (
                      <p className="font-mono text-xs text-zinc-500">{key.key}</p>
                    ) : (
                      <p className="text-xs text-zinc-600">No key configured</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs ${key.status === "Active" ? "text-success" : "text-zinc-500"}`}>
                    {key.status}
                  </span>
                  {key.key ? (
                    <div className="flex gap-1">
                      <button className="rounded-md bg-surface-2 px-2 py-1 text-xs text-zinc-400 hover:text-foreground">
                        Edit
                      </button>
                      <button className="rounded-md bg-danger/10 px-2 py-1 text-xs text-danger hover:bg-danger/20">
                        Remove
                      </button>
                    </div>
                  ) : (
                    <button className="rounded-md bg-primary/10 px-2 py-1 text-xs text-primary hover:bg-primary/20">
                      Configure
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Usage Alert Toggles */}
        <div className="rounded-xl border border-border bg-surface p-6">
          <h2 className="mb-4 font-semibold">Usage Alerts</h2>
          <div className="space-y-4">
            {[
              { key: "budget" as const, label: "Budget threshold alerts", desc: "Notify when spending exceeds 80% of monthly budget" },
              { key: "agentDown" as const, label: "Agent down alerts", desc: "Notify when an agent goes offline or encounters errors" },
              { key: "highCpu" as const, label: "High resource usage", desc: "Notify when CPU or memory exceeds 90%" },
              { key: "securityEvent" as const, label: "Security events", desc: "Notify on failed auth attempts, policy violations" },
              { key: "weeklyReport" as const, label: "Weekly digest", desc: "Receive weekly summary of usage and costs" },
            ].map((toggle) => (
              <div key={toggle.key} className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium">{toggle.label}</h3>
                  <p className="text-xs text-zinc-500">{toggle.desc}</p>
                </div>
                <button
                  onClick={() => setAlerts((prev) => ({ ...prev, [toggle.key]: !prev[toggle.key] }))}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    alerts[toggle.key] ? "bg-primary" : "bg-border"
                  }`}
                >
                  <div
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                      alerts[toggle.key] ? "translate-x-5.5" : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
