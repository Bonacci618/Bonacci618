import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="section-padding">
      <div className="container-narrow mx-auto">
        <div className="gradient-border">
          <div className="relative overflow-hidden rounded-xl bg-surface-900 px-8 py-16 text-center sm:px-16">
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 via-transparent to-accent-500/10" />

            <div className="relative">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to deploy your{" "}
                <span className="gradient-text">AI agent</span>?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-white/50">
                Join thousands of developers running OpenClaw on NanoClaw.
                30 seconds from signup to a running instance.
              </p>
              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <Link
                  href="/dashboard"
                  className="btn-primary gap-2 text-base"
                >
                  Launch Your Instance
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="#pricing" className="btn-secondary gap-2 text-base">
                  View Pricing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
