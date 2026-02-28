"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Zap,
  LayoutDashboard,
  Bot,
  Terminal,
  Settings,
  BarChart3,
  Shield,
  Store,
  Bell,
  User,
  Search,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";

const sidebarLinks = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Overview" },
  { href: "/dashboard/agents", icon: Bot, label: "Agents" },
  { href: "/dashboard/terminal", icon: Terminal, label: "Terminal" },
  { href: "/dashboard/analytics", icon: BarChart3, label: "Analytics" },
  { href: "/dashboard/skills", icon: Store, label: "Skills" },
  { href: "/dashboard/security", icon: Shield, label: "Security & GDPR" },
  { href: "/dashboard/settings", icon: Settings, label: "Settings" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex h-screen bg-surface-950">
      {/* Sidebar */}
      <aside className="flex w-64 flex-col border-r border-white/5 bg-surface-900/50">
        <div className="flex h-16 items-center gap-2.5 border-b border-white/5 px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-accent-500">
            <Zap className="h-4 w-4 text-white" />
          </div>
          <span className="text-lg font-bold">NanoClaw</span>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {sidebarLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/dashboard" && pathname?.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                  isActive
                    ? "bg-brand-500/10 text-brand-300 font-medium"
                    : "text-white/50 hover:bg-white/5 hover:text-white/80"
                )}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Instance selector */}
        <div className="border-t border-white/5 p-3">
          <button className="flex w-full items-center gap-3 rounded-lg bg-white/5 px-3 py-2.5 text-sm text-white/70 transition-colors hover:bg-white/10">
            <div className="h-2 w-2 rounded-full bg-green-400" />
            <span className="flex-1 text-left truncate">nc-a1b2c3 (Pro)</span>
            <ChevronDown className="h-4 w-4 text-white/40" />
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex h-16 items-center justify-between border-b border-white/5 px-6">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
              <input
                type="text"
                placeholder="Search agents, skills, logs..."
                className="w-80 rounded-lg border border-white/10 bg-white/5 py-2 pl-10 pr-4 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/25"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative text-white/50 hover:text-white">
              <Bell className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-brand-500" />
            </button>
            <div className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-1.5">
              <User className="h-4 w-4 text-white/50" />
              <span className="text-sm text-white/70">satoshi.cipher</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
