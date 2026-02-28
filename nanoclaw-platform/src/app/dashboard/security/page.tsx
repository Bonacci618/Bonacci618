"use client";

import {
  Shield,
  Lock,
  Globe,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Download,
  Eye,
} from "lucide-react";

const complianceChecks = [
  { label: "Data residency: EU-only", status: "pass", detail: "eu-west-1 (Ireland)" },
  { label: "Encryption at rest (AES-256)", status: "pass", detail: "All volumes encrypted" },
  { label: "Encryption in transit (TLS 1.3)", status: "pass", detail: "SSL auto-provisioned" },
  { label: "Container isolation", status: "pass", detail: "CPU, memory, PID limits enforced" },
  { label: "DPA signed", status: "pass", detail: "Data Processing Agreement active" },
  { label: "Right to erasure endpoint", status: "pass", detail: "DELETE /api/v1/gdpr/erase" },
  { label: "Audit log retention (90d)", status: "pass", detail: "812 events logged" },
  { label: "API key rotation", status: "warning", detail: "Last rotated 45 days ago" },
  { label: "Two-factor authentication", status: "pass", detail: "TOTP enabled" },
  { label: "Backup encryption", status: "pass", detail: "Daily encrypted backups" },
];

const auditLog = [
  { time: "17:28:03", event: "Agent heartbeat", actor: "agent-001", ip: "10.0.1.42" },
  { time: "17:25:02", event: "Email flagged as urgent", actor: "agent-001", ip: "10.0.1.42" },
  { time: "17:20:11", event: "PR review submitted", actor: "agent-002", ip: "10.0.1.43" },
  { time: "17:15:00", event: "User login (TOTP)", actor: "satoshi.cipher", ip: "82.132.x.x" },
  { time: "17:10:45", event: "Skill installed: web-research", actor: "satoshi.cipher", ip: "82.132.x.x" },
  { time: "16:55:22", event: "Agent config updated", actor: "satoshi.cipher", ip: "82.132.x.x" },
  { time: "16:30:00", event: "Automated backup completed", actor: "system", ip: "10.0.0.1" },
  { time: "16:00:01", event: "SSL cert renewed", actor: "system", ip: "10.0.0.1" },
];

export default function SecurityPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Security & GDPR</h1>
        <p className="mt-1 text-sm text-white/50">
          Compliance status, audit logs, and data protection controls
        </p>
      </div>

      {/* Compliance overview */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-green-500/20 bg-green-500/5 p-5">
          <Shield className="mb-3 h-5 w-5 text-green-400" />
          <h3 className="font-semibold text-green-300">GDPR Compliant</h3>
          <p className="mt-1 text-sm text-green-300/60">
            All data processed in EU. DPA active.
          </p>
        </div>
        <div className="rounded-xl border border-green-500/20 bg-green-500/5 p-5">
          <Lock className="mb-3 h-5 w-5 text-green-400" />
          <h3 className="font-semibold text-green-300">SOC 2 Ready</h3>
          <p className="mt-1 text-sm text-green-300/60">
            Encryption, access controls, audit logging.
          </p>
        </div>
        <div className="rounded-xl border border-brand-500/20 bg-brand-500/5 p-5">
          <Globe className="mb-3 h-5 w-5 text-brand-400" />
          <h3 className="font-semibold text-brand-300">EU Region Only</h3>
          <p className="mt-1 text-sm text-brand-300/60">
            eu-west-1 (Ireland). No cross-border transfers.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Compliance checks */}
        <div className="rounded-xl border border-white/10 bg-white/[0.02]">
          <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
            <h2 className="font-semibold">Compliance Checklist</h2>
            <button className="flex items-center gap-1.5 text-xs text-brand-400 hover:text-brand-300">
              <Download className="h-3 w-3" />
              Export Report
            </button>
          </div>
          <div className="divide-y divide-white/5">
            {complianceChecks.map((check) => (
              <div
                key={check.label}
                className="flex items-center gap-3 px-5 py-3"
              >
                {check.status === "pass" ? (
                  <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-green-400" />
                ) : (
                  <AlertTriangle className="h-4 w-4 flex-shrink-0 text-amber-400" />
                )}
                <div className="flex-1 min-w-0">
                  <span className="text-sm text-white/70">{check.label}</span>
                </div>
                <span className="text-xs text-white/30">{check.detail}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Audit log */}
        <div className="rounded-xl border border-white/10 bg-white/[0.02]">
          <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
            <h2 className="font-semibold">Audit Log</h2>
            <button className="flex items-center gap-1.5 text-xs text-brand-400 hover:text-brand-300">
              <Eye className="h-3 w-3" />
              View All
            </button>
          </div>
          <div className="divide-y divide-white/5">
            {auditLog.map((entry, i) => (
              <div key={i} className="px-5 py-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/70">{entry.event}</span>
                  <span className="font-mono text-xs text-white/30">
                    {entry.time}
                  </span>
                </div>
                <div className="mt-0.5 flex items-center gap-2 text-xs text-white/30">
                  <span>{entry.actor}</span>
                  <span>&middot;</span>
                  <span>{entry.ip}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* GDPR actions */}
      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
        <h2 className="mb-4 font-semibold">GDPR Data Controls</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <button className="rounded-lg border border-white/10 px-4 py-3 text-left transition-colors hover:bg-white/5">
            <FileText className="mb-2 h-4 w-4 text-brand-400" />
            <h3 className="text-sm font-medium">Export My Data</h3>
            <p className="mt-1 text-xs text-white/40">
              Download all personal data (Art. 20)
            </p>
          </button>
          <button className="rounded-lg border border-white/10 px-4 py-3 text-left transition-colors hover:bg-white/5">
            <Download className="mb-2 h-4 w-4 text-brand-400" />
            <h3 className="text-sm font-medium">Download DPA</h3>
            <p className="mt-1 text-xs text-white/40">
              Data Processing Agreement (PDF)
            </p>
          </button>
          <button className="rounded-lg border border-red-500/20 px-4 py-3 text-left transition-colors hover:bg-red-500/5">
            <Shield className="mb-2 h-4 w-4 text-red-400" />
            <h3 className="text-sm font-medium text-red-400">
              Request Erasure
            </h3>
            <p className="mt-1 text-xs text-white/40">
              Right to be forgotten (Art. 17)
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}
