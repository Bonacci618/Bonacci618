"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <span className="text-primary">🦀</span>
          <span>NanoClaw</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          <Link href="/skills" className="text-sm text-zinc-400 transition hover:text-foreground">
            Skills
          </Link>
          <Link href="/pricing" className="text-sm text-zinc-400 transition hover:text-foreground">
            Pricing
          </Link>
          <Link
            href="https://github.com/nanoclaw"
            className="text-sm text-zinc-400 transition hover:text-foreground"
            target="_blank"
          >
            GitHub
          </Link>
          <Link href="/dashboard" className="text-sm text-zinc-400 transition hover:text-foreground">
            Dashboard
          </Link>
          <Link
            href="/dashboard"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-zinc-900 transition hover:bg-primary-dim"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? (
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M6 18L18 6" />
            </svg>
          ) : (
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-border bg-background px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            <Link href="/skills" className="text-sm text-zinc-400" onClick={() => setOpen(false)}>
              Skills
            </Link>
            <Link href="/pricing" className="text-sm text-zinc-400" onClick={() => setOpen(false)}>
              Pricing
            </Link>
            <Link href="/dashboard" className="text-sm text-zinc-400" onClick={() => setOpen(false)}>
              Dashboard
            </Link>
            <Link
              href="/dashboard"
              className="rounded-lg bg-primary px-4 py-2 text-center text-sm font-medium text-zinc-900"
              onClick={() => setOpen(false)}
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
