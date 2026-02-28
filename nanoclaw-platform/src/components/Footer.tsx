import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2 text-lg font-bold">
              <span className="text-primary">🦀</span> NanoClaw
            </div>
            <p className="text-sm text-zinc-400">
              Self-host AI agents on your infrastructure. Open source, GDPR-compliant, and
              cost-effective.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Product</h4>
            <div className="flex flex-col gap-2">
              <Link href="/skills" className="text-sm text-zinc-400 hover:text-foreground">
                Skills Marketplace
              </Link>
              <Link href="/pricing" className="text-sm text-zinc-400 hover:text-foreground">
                Pricing
              </Link>
              <Link href="/dashboard" className="text-sm text-zinc-400 hover:text-foreground">
                Dashboard
              </Link>
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Resources</h4>
            <div className="flex flex-col gap-2">
              <span className="text-sm text-zinc-500">Documentation</span>
              <span className="text-sm text-zinc-500">API Reference</span>
              <span className="text-sm text-zinc-500">Blog</span>
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Legal</h4>
            <div className="flex flex-col gap-2">
              <span className="text-sm text-zinc-500">Privacy Policy</span>
              <span className="text-sm text-zinc-500">Terms of Service</span>
              <span className="text-sm text-zinc-500">DPA</span>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-zinc-500">
          © {new Date().getFullYear()} NanoClaw. Open-source under MIT License.
        </div>
      </div>
    </footer>
  );
}
