import Link from "next/link";
import { Zap, Github, Twitter } from "lucide-react";

const footerLinks = {
  Product: [
    { href: "#features", label: "Features" },
    { href: "#pricing", label: "Pricing" },
    { href: "/skills", label: "Skills Marketplace" },
    { href: "/dashboard", label: "Dashboard" },
  ],
  Resources: [
    { href: "#", label: "Documentation" },
    { href: "#", label: "API Reference" },
    { href: "#", label: "Blog" },
    { href: "#", label: "Changelog" },
  ],
  Company: [
    { href: "#", label: "About" },
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Terms of Service" },
    { href: "#", label: "GDPR Compliance" },
  ],
  Community: [
    { href: "#", label: "Discord" },
    { href: "#", label: "GitHub" },
    { href: "#", label: "Twitter / X" },
    { href: "#", label: "Reddit" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-surface-950">
      <div className="container-wide mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-accent-500">
                <Zap className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold">NanoClaw</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              Managed OpenClaw hosting with agent orchestration, skill
              marketplace, and GDPR-compliant infrastructure. Your AI agents,
              your rules.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white/50 transition-colors hover:border-white/20 hover:text-white"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white/50 transition-colors hover:border-white/20 hover:text-white"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="mb-4 text-sm font-semibold text-white/80">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/40 transition-colors hover:text-white/70"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 md:flex-row">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} NanoClaw. All rights reserved. GDPR
            compliant. Data processed in EU regions.
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="text-xs text-white/30 hover:text-white/50"
            >
              Privacy
            </Link>
            <Link
              href="#"
              className="text-xs text-white/30 hover:text-white/50"
            >
              Terms
            </Link>
            <Link
              href="#"
              className="text-xs text-white/30 hover:text-white/50"
            >
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
