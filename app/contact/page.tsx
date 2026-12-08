import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "./ContactForm";
import PageHeader from "@/components/layout/PageHeader";
import { Reveal, SpotlightCard } from "@/components/motion/Reveal";
import { FiArrowUpRight, FiClock, FiMessageSquare } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Contact | Shreyash Swami",
  description: "Get in touch with me.",
};

export default function ContactPage() {
  return (
    <main className="flex flex-col flex-1 px-6 pb-24 md:px-10">
      <div className="max-w-5xl mx-auto w-full">
        <PageHeader
          eyebrow="04 / Connect"
          title="Get in Touch"
          subtitle="Have a product idea, engineering challenge, or collaboration in mind? Drop a note."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Studio Info Column */}
          <Reveal className="lg:col-span-5 flex flex-col gap-4">
            <SpotlightCard className="p-6 glass-panel">
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-500 mb-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Open for Inquiries</span>
                </div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-2">
                  Let&apos;s build something thoughtful
                </h2>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                  Whether it&apos;s full-stack architecture, an AI-powered interface, or a creative web experience, I&apos;d love to hear what you&apos;re working on.
                </p>
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-6 glass-panel">
              <div className="relative z-10 flex flex-col gap-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-hover-bg border border-border-primary text-accent">
                    <FiClock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-medium text-foreground block">
                      Quick Response
                    </span>
                    <span className="text-text-muted text-xs">
                      Usually replies within 24–48 hours
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-hover-bg border border-border-primary text-indigo-500">
                    <FiMessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-medium text-foreground block">
                      Direct Channels
                    </span>
                    <div className="flex flex-wrap gap-3 mt-1">
                      <Link
                        href="https://github.com/Shreyash0712"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-text-secondary hover:text-accent transition-colors"
                      >
                        GitHub
                        <FiArrowUpRight className="w-3 h-3" />
                      </Link>
                      <Link
                        href="/resume"
                        className="inline-flex items-center gap-1 text-xs text-text-secondary hover:text-accent transition-colors"
                      >
                        Resume
                        <FiArrowUpRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Right Form Column */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </main>
  );
}
