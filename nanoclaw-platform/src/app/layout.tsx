import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NanoClaw — Self-Host AI Agents in Minutes",
  description:
    "Open-source platform to deploy, manage, and scale AI agents. Self-host on your infrastructure with full control, or let NanoClaw Cloud handle everything.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
