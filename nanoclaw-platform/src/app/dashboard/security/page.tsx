"use client";

import { useState } from "react";

const CHECKLIST = [
  { label: "TLS 1.3 enabled for all connections", done: true },
  { label: "AES-256 encryption at rest", done: true },
  { label: "EU-only data residency configured", done: true },
  { label: "DPA (Data Processing Agreement) signed", done: true },
  { label: "Sub-processor register maintained", done: true },
  { label: "Right-to-erasure pipeline active", done: true },
  { label: "Audit logging enabled", done: true },
  { label: "Container network policies enforced", done: true },
  { label: "API key rotation policy (90 days)", done: false },
  { label: "Penetration test completed", done: false },
];

const AUDIT_LOG = [
  { time: "2026-02-28 14:22:08", user: "admin", action: "agent.restart", target: "doc-writer", ip: "10.0.1.4" },
  { time: "2026-02-28 13:15:42", user: "admin", action: "settings.update", target: "api_key_openai", ip: "10.0.1.4" },
  { time: "2026-02-28 11:03:19", user: "system", action: "backup.complete", target: "daily_backup_20260228", ip: "10.0.1.1" },
  { time: "2026-02-28 09:45:00", user: "admin", action: "agent.create", target: "security-scanner", ip: "10.0.1.4" },
  { time: "2026-02-27 22:00:00", user: "system", action: "cert.renewed", target: "*.nanoclaw.eu", ip: "10.0.1.1" },
  { time: "2026-02-27 18:30:12", user: "admin", action: "gdpr.export", target: "user_data_export_0227", ip: "10.0.1.4" },
  { time: "2026-02-27 14:12:33", user: "system", action: "alert.triggered", target: "high_cpu_security-scanner", ip: "10.0.1.1" },
  { time: "2026-02-27 10:00:00", user: "system", action: "backup.complete", target: "daily_backup_20260227", ip: "10.0.1.1" },
];

export default function SecurityPage() {
  const [showExportModal, setShowExportModal] = useState(false);

  const completedCount = CHECKLIST.filter((c) => c.done).length;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Security & GDPR</h1>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Compliance Checklist */}
        <div className="rounded-xl border border-border bg-surface p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">Compliance Checklist</h2>
            <span className="text-xs text-zinc-400">
              {completedCount}/{CHECKLIST.length} complete
            </span>
          </div>
          <div className="mb-4 h-2 overflow-hidden rounded-full bg-border">
            <div
              className="h-full rounded-full bg-success"
              style={{ width: `${(completedCount / CHECKLIST.length) * 100}%` }}
            />
          </div>
          <div className="space-y-3">
            {CHECKLIST.map((item) => (
              <div key={item.label} className="flex items-center gap-3 text-sm">
                <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border text-xs ${
                  item.done
                    ? "border-success bg-success/10 text-success"
                    : "border-border text-zinc-600"
                }`}>
                  {item.done ? "✓" : ""}
                </span>
                <span className={item.done ? "text-zinc-300" : "text-zinc-500"}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* GDPR Data Controls */}
        <div className="rounded-xl border border-border bg-surface p-6">
          <h2 className="mb-4 font-semibold">GDPR Data Controls</h2>
          <div className="space-y-4">
            <div className="rounded-lg border border-border bg-background p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium">Data Export</h3>
                  <p className="text-xs text-zinc-500">Export all user data in GDPR-compliant format</p>
                </div>
                <button
                  onClick={() => setShowExportModal(true)}
                  className="rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20"
                >
                  Export
                </button>
              </div>
            </div>
            <div className="rounded-lg border border-border bg-background p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium">DPA Management</h3>
                  <p className="text-xs text-zinc-500">Generate and manage Data Processing Agreements</p>
                </div>
                <button className="rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20">
                  Manage
                </button>
              </div>
            </div>
            <div className="rounded-lg border border-border bg-background p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium">Data Erasure</h3>
                  <p className="text-xs text-zinc-500">Process right-to-erasure requests</p>
                </div>
                <button className="rounded-lg bg-danger/10 px-3 py-1.5 text-xs font-medium text-danger hover:bg-danger/20">
                  Request
                </button>
              </div>
            </div>
            <div className="rounded-lg border border-border bg-background p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium">Data Residency</h3>
                  <p className="text-xs text-zinc-500">All data stored in EU (Frankfurt, DE)</p>
                </div>
                <span className="rounded-lg bg-success/10 px-3 py-1.5 text-xs font-medium text-success">EU Only</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Audit Log */}
      <div className="mt-6 rounded-xl border border-border bg-surface overflow-hidden">
        <div className="border-b border-border px-6 py-4">
          <h2 className="font-semibold">Audit Log</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50 text-xs text-zinc-500">
                <th className="px-6 py-3 text-left font-medium">Timestamp</th>
                <th className="px-6 py-3 text-left font-medium">User</th>
                <th className="px-6 py-3 text-left font-medium">Action</th>
                <th className="px-6 py-3 text-left font-medium">Target</th>
                <th className="px-6 py-3 text-left font-medium">IP</th>
              </tr>
            </thead>
            <tbody>
              {AUDIT_LOG.map((entry, i) => (
                <tr key={i} className="border-b border-border/30 last:border-0 hover:bg-surface-2">
                  <td className="px-6 py-3 font-mono text-xs text-zinc-500">{entry.time}</td>
                  <td className="px-6 py-3 text-zinc-300">{entry.user}</td>
                  <td className="px-6 py-3">
                    <span className="rounded-md bg-surface-2 px-2 py-0.5 font-mono text-xs text-primary">
                      {entry.action}
                    </span>
                  </td>
                  <td className="px-6 py-3 font-mono text-xs text-zinc-400">{entry.target}</td>
                  <td className="px-6 py-3 font-mono text-xs text-zinc-500">{entry.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Export Modal */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-8 mx-4">
            <h2 className="mb-4 text-xl font-bold">Export Data</h2>
            <p className="mb-6 text-sm text-zinc-400">
              This will generate a GDPR-compliant export of all user data, including agent
              configurations, logs, and analytics. The export will be available as a ZIP file.
            </p>
            <div className="mb-6 space-y-3">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="accent-primary" defaultChecked /> Agent configurations
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="accent-primary" defaultChecked /> Usage logs
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="accent-primary" defaultChecked /> Analytics data
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="accent-primary" defaultChecked /> Audit trail
              </label>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowExportModal(false)}
                className="flex-1 rounded-lg border border-border py-2.5 text-sm font-medium hover:bg-surface-2"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowExportModal(false)}
                className="flex-1 rounded-lg bg-primary py-2.5 text-sm font-semibold text-zinc-900 hover:bg-primary-dim"
              >
                Generate Export
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
