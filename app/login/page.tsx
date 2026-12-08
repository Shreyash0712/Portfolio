"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { FaGithub } from "react-icons/fa6";
import { FiArrowLeft } from "react-icons/fi";
import { SpotlightCard } from "@/components/motion/Reveal";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("Invalid email or password");
    } else {
      window.location.href = "/admin";
    }
  }

  return (
    <main className="flex flex-1 items-center justify-center px-6 py-16">
      <div className="w-full max-w-sm">
        <SpotlightCard className="p-7 sm:p-8 glass-panel">
          <div className="relative z-10">
            <div className="text-center mb-8">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent block mb-2">
                Studio Access
              </span>
              <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
                Admin Login
              </h1>
            </div>

            <button
              onClick={() => signIn("github", { callbackUrl: "/admin" })}
              className="w-full flex items-center justify-center gap-2.5 rounded-full border border-border-primary bg-background hover:bg-hover-bg px-4 py-3 text-xs font-mono uppercase tracking-wider text-foreground transition-colors cursor-pointer"
            >
              <FaGithub className="w-4 h-4" />
              Continue with GitHub
            </button>

            <div className="flex items-center gap-3 my-6">
              <div className="flex-1 h-px bg-border-primary" />
              <span className="font-mono text-[10px] text-text-muted uppercase tracking-widest">
                or
              </span>
              <div className="flex-1 h-px bg-border-primary" />
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label
                  htmlFor="email"
                  className="block font-mono text-[11px] uppercase tracking-wider text-text-muted mb-1.5"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  required
                  className="w-full rounded-xl border border-border-primary bg-background/80 px-4 py-3 text-sm text-foreground placeholder:text-text-muted focus:outline-none focus:border-accent/60 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block font-mono text-[11px] uppercase tracking-wider text-text-muted mb-1.5"
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full rounded-xl border border-border-primary bg-background/80 px-4 py-3 text-sm text-foreground placeholder:text-text-muted focus:outline-none focus:border-accent/60 transition-all"
                />
              </div>

              {error && (
                <p className="text-xs text-red-500 text-center bg-red-500/10 border border-red-500/20 rounded-lg py-2 px-3">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-primary px-4 py-3 text-xs font-mono uppercase tracking-wider font-medium text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed mt-1 cursor-pointer"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <p className="mt-6 text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted hover:text-foreground transition-colors"
              >
                <FiArrowLeft className="w-3.5 h-3.5" />
                Back to home
              </Link>
            </p>
          </div>
        </SpotlightCard>
      </div>
    </main>
  );
}
