"use client";

const integrations = [
  { name: "WhatsApp", color: "bg-green-500/20 text-green-400" },
  { name: "Telegram", color: "bg-blue-400/20 text-blue-300" },
  { name: "Slack", color: "bg-purple-500/20 text-purple-400" },
  { name: "Gmail", color: "bg-red-500/20 text-red-400" },
  { name: "Notion", color: "bg-white/20 text-white/80" },
  { name: "Discord", color: "bg-indigo-500/20 text-indigo-400" },
  { name: "Signal", color: "bg-blue-600/20 text-blue-400" },
  { name: "Calendar", color: "bg-cyan-500/20 text-cyan-400" },
  { name: "GitHub", color: "bg-white/20 text-white/80" },
  { name: "Linear", color: "bg-violet-500/20 text-violet-400" },
  { name: "Jira", color: "bg-blue-500/20 text-blue-400" },
  { name: "Trello", color: "bg-sky-500/20 text-sky-400" },
  { name: "Stripe", color: "bg-purple-400/20 text-purple-300" },
  { name: "Shopify", color: "bg-green-400/20 text-green-300" },
  { name: "HubSpot", color: "bg-orange-500/20 text-orange-400" },
  { name: "Salesforce", color: "bg-blue-400/20 text-blue-300" },
  { name: "Zapier", color: "bg-orange-400/20 text-orange-300" },
  { name: "n8n", color: "bg-red-400/20 text-red-300" },
  { name: "Airtable", color: "bg-teal-500/20 text-teal-400" },
  { name: "Google Drive", color: "bg-yellow-500/20 text-yellow-400" },
  { name: "Dropbox", color: "bg-blue-500/20 text-blue-400" },
  { name: "AWS S3", color: "bg-orange-500/20 text-orange-400" },
  { name: "PostgreSQL", color: "bg-blue-600/20 text-blue-400" },
  { name: "Redis", color: "bg-red-600/20 text-red-400" },
];

export function Integrations() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="container-wide relative mx-auto">
        <div className="mx-auto max-w-2xl text-center">
          <div className="badge mb-4">Ecosystem</div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="gradient-text">850+ integrations</span> and
            growing
          </h2>
          <p className="mt-4 text-lg text-white/50">
            Connect your agent to every tool in your stack. Message on WhatsApp,
            manage tasks in Notion, deploy from GitHub &mdash; all autonomous.
          </p>
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-3">
          {integrations.map((integration) => (
            <div
              key={integration.name}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all hover:scale-105 ${integration.color} border border-white/5`}
            >
              {integration.name}
            </div>
          ))}
          <div className="flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/40">
            +826 more
          </div>
        </div>
      </div>
    </section>
  );
}
