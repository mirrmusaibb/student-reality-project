"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { initializeFirebaseAppCheck } from "@/lib/firebase/client";
import { cn } from "@/lib/utils/cn";
import { ToastProvider } from "@/components/ui/toast";

export function AppShell({ children }: { children: ReactNode }) {
  useEffect(() => {
    initializeFirebaseAppCheck();
  }, []);

  return (
    <ToastProvider>
        <header className="sticky top-0 z-40 border-b border-border/70 bg-bg/88 backdrop-blur-xl">
          <nav className="container flex h-16 items-center justify-between" aria-label="Main navigation">
            <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-text">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent-soft text-accent">
                <ShieldCheck aria-hidden="true" size={18} />
              </span>
              <span>Student Reality</span>
            </Link>
            <div className="hidden items-center gap-6 text-sm text-muted sm:flex">
              <Link className="transition hover:text-text" href="/privacy">
                Privacy
              </Link>
              <Link className="transition hover:text-text" href="/resources">
                Resources
              </Link>
              <Link className="transition hover:text-text" href="/research-updates">
                Research
              </Link>
            </div>
            <Link
              href="/consent"
              className={cn(
                "rounded-md bg-text px-4 py-2 text-sm font-medium text-white transition hover:bg-accent",
                "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              )}
            >
              Start
            </Link>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="border-t border-border bg-white/70">
          <div className="container grid gap-4 py-8 text-sm text-muted md:grid-cols-[1fr_auto]">
            <p>
              A confidential research project. Not therapy, diagnosis, crisis counseling, or a
              replacement for professional help.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/terms" className="hover:text-text">
                Terms
              </Link>
              <Link href="/privacy" className="hover:text-text">
                Privacy
              </Link>
              <Link href="/resources" className="hover:text-text">
                Help resources
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </ToastProvider>
  );
}
