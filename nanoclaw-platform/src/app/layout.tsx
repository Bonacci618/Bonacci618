import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NanoClaw — Managed OpenClaw Hosting & Agent Orchestration",
  description:
    "Your own OpenClaw instance in 30 seconds. Managed hosting, agent dashboard, skill marketplace, and GDPR-compliant infrastructure for AI agents.",
  keywords: [
    "OpenClaw",
    "AI agent",
    "managed hosting",
    "NanoClaw",
    "skill marketplace",
    "agent orchestration",
  ],
  openGraph: {
    title: "NanoClaw — Managed OpenClaw Hosting & Agent Orchestration",
    description:
      "Your own OpenClaw instance in 30 seconds. Managed hosting, agent dashboard, and GDPR-compliant infrastructure.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
