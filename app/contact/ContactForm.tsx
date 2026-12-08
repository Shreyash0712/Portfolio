"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSend, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { SpotlightCard, Magnetic } from "@/components/motion/Reveal";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Failed to send message");
      }

      setSuccess(true);
      (e.target as HTMLFormElement).reset();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <SpotlightCard className="p-6 sm:p-8 glass-panel">
      <form className="relative z-10 flex flex-col gap-5" onSubmit={handleSubmit}>
        <AnimatePresence>
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3 rounded-xl bg-emerald-500/10 p-4 text-sm text-emerald-600 dark:text-emerald-400 border border-emerald-500/25"
            >
              <FiCheckCircle className="w-4 h-4 shrink-0" />
              <span>Message sent successfully! I&apos;ll get back to you soon.</span>
            </motion.div>
          )}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3 rounded-xl bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-400 border border-red-500/25"
            >
              <FiAlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="name"
              className="block font-mono text-[11px] uppercase tracking-wider text-text-muted mb-2"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full rounded-xl bg-background/80 border border-border-primary px-4 py-3 text-sm text-foreground placeholder-text-muted outline-none focus:border-accent/60 transition-all disabled:opacity-50"
              placeholder="Jane Doe"
              disabled={loading}
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block font-mono text-[11px] uppercase tracking-wider text-text-muted mb-2"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full rounded-xl bg-background/80 border border-border-primary px-4 py-3 text-sm text-foreground placeholder-text-muted outline-none focus:border-accent/60 transition-all disabled:opacity-50"
              placeholder="jane@example.com"
              disabled={loading}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="subject"
            className="block font-mono text-[11px] uppercase tracking-wider text-text-muted mb-2"
          >
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            required
            className="w-full rounded-xl bg-background/80 border border-border-primary px-4 py-3 text-sm text-foreground placeholder-text-muted outline-none focus:border-accent/60 transition-all disabled:opacity-50"
            placeholder="Project inquiry, collaboration, or hello"
            disabled={loading}
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="block font-mono text-[11px] uppercase tracking-wider text-text-muted mb-2"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className="w-full rounded-xl bg-background/80 border border-border-primary px-4 py-3 text-sm text-foreground placeholder-text-muted outline-none focus:border-accent/60 transition-all resize-y min-h-[130px] disabled:opacity-50"
            placeholder="Tell me a little about what you're building..."
            disabled={loading}
          />
        </div>

        <div className="pt-2">
          <Magnetic>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-primary px-7 py-3 text-xs font-mono uppercase tracking-wider font-medium text-primary-foreground hover:opacity-90 transition-opacity w-full sm:w-auto disabled:opacity-50 cursor-pointer"
            >
              <span>{loading ? "Sending..." : "Send Message"}</span>
              <FiSend className="w-3.5 h-3.5" />
            </button>
          </Magnetic>
        </div>
      </form>
    </SpotlightCard>
  );
}
