"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("secretary@bindhyabasini.org.np");
  const [password, setPassword] = useState("••••••••••••");
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      router.push("/admin");
    }, 350);
  }

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <div className="nepali-border-strip" />
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-border bg-surface shadow-xl overflow-hidden">
            {/* Heritage banner */}
            <div className="bg-gradient-to-br from-[#541010] via-crimson to-[#8b2319] px-6 py-7 text-center text-white">
              <div className="mx-auto h-14 w-14 rounded-full bg-white/10 border-2 border-saffron-border flex items-center justify-center font-serif text-2xl font-bold text-saffron-light shadow-md">
                वि
              </div>
              <h1 className="mt-3.5 font-serif text-xl font-bold tracking-tight">
                विन्ध्यवासिनी धार्मिक क्षेत्र विकास समिति
              </h1>
              <p className="mt-1 text-xs text-amber-100/90">
                Bindhyabasini Samiti — Next.js Admin Console
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4">
              <div>
                <label htmlFor="admin-user" className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
                  Staff Email or Username
                </label>
                <input
                  id="admin-user"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:bg-surface"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="admin-pass" className="block text-xs font-semibold uppercase tracking-wide text-ink-muted">
                    Password
                  </label>
                  <span className="text-xs text-crimson font-medium">Miruwa, Pokhara-2</span>
                </div>
                <input
                  id="admin-pass"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:bg-surface"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-crimson py-2.5 text-sm font-semibold text-white hover:bg-crimson-dark transition-colors shadow-xs disabled:opacity-60"
              >
                {submitting ? "Signing in…" : "Sign In to Admin Panel"}
              </button>

              <p className="text-center text-xs text-ink-muted pt-1">
                Design preview mode — click Sign In to enter the dashboard.
              </p>
            </form>
          </div>

          <div className="mt-5 text-center">
            <Link href="/ne" className="text-xs font-medium text-ink-muted hover:text-crimson">
              ← Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
