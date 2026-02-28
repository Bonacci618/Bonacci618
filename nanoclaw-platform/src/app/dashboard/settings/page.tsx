"use client";

import { Save, Key, Globe, Bell, Shield, Cpu } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="mt-1 text-sm text-white/50">
          Instance configuration, API keys, and preferences
        </p>
      </div>

      <div className="mx-auto max-w-3xl space-y-6">
        {/* Instance settings */}
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
          <div className="mb-5 flex items-center gap-2">
            <Cpu className="h-4 w-4 text-brand-400" />
            <h2 className="font-semibold">Instance Configuration</h2>
          </div>
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm text-white/60">
                  Instance Name
                </label>
                <input
                  type="text"
                  defaultValue="nc-a1b2c3"
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-brand-500/50"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm text-white/60">
                  Custom Domain
                </label>
                <input
                  type="text"
                  placeholder="agents.yourdomain.com"
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-brand-500/50"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm text-white/60">
                Region
              </label>
              <select className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-brand-500/50">
                <option>eu-west-1 (Ireland) — GDPR</option>
                <option>eu-central-1 (Frankfurt) — GDPR</option>
                <option>us-east-1 (Virginia)</option>
                <option>us-west-2 (Oregon)</option>
              </select>
            </div>
          </div>
        </div>

        {/* API Keys */}
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
          <div className="mb-5 flex items-center gap-2">
            <Key className="h-4 w-4 text-brand-400" />
            <h2 className="font-semibold">API Keys (BYOK)</h2>
          </div>
          <p className="mb-4 text-sm text-white/40">
            Bring your own API keys. Keys are encrypted at rest and never leave
            your container.
          </p>
          <div className="space-y-4">
            {[
              { name: "Anthropic (Claude)", placeholder: "sk-ant-..." },
              { name: "OpenAI", placeholder: "sk-..." },
              { name: "Google (Gemini)", placeholder: "AIza..." },
            ].map((key) => (
              <div key={key.name}>
                <label className="mb-1.5 block text-sm text-white/60">
                  {key.name}
                </label>
                <input
                  type="password"
                  placeholder={key.placeholder}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-brand-500/50 font-mono"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
          <div className="mb-5 flex items-center gap-2">
            <Bell className="h-4 w-4 text-brand-400" />
            <h2 className="font-semibold">Usage Alerts</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/70">70% usage warning</p>
                <p className="text-xs text-white/40">
                  Alert when daily API spend hits 70%
                </p>
              </div>
              <div className="h-6 w-11 rounded-full bg-brand-500 p-0.5">
                <div className="h-5 w-5 translate-x-5 rounded-full bg-white transition-transform" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/70">90% usage critical</p>
                <p className="text-xs text-white/40">
                  Critical alert at 90% of daily limit
                </p>
              </div>
              <div className="h-6 w-11 rounded-full bg-brand-500 p-0.5">
                <div className="h-5 w-5 translate-x-5 rounded-full bg-white transition-transform" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/70">Hard cap</p>
                <p className="text-xs text-white/40">
                  Stop agents when daily limit reached
                </p>
              </div>
              <div className="h-6 w-11 rounded-full bg-white/20 p-0.5">
                <div className="h-5 w-5 rounded-full bg-white transition-transform" />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm text-white/60">
                Daily API Budget
              </label>
              <input
                type="text"
                defaultValue="$7.50"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-brand-500/50"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button className="btn-primary gap-2 text-sm">
            <Save className="h-4 w-4" />
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
