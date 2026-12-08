import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import { about } from "@/lib/schema";
import PageHeader from "@/components/layout/PageHeader";
import ExperienceTimeline from "@/components/about/ExperienceTimeline";
import HtmlParser from "@/components/HtmlParser";
import { Reveal, SpotlightCard } from "@/components/motion/Reveal";
import { FiArrowUpRight } from "react-icons/fi";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "About | Shreyash Swami",
  description: "A little bit about me.",
};

async function getAbout(): Promise<string> {
  try {
    const result = await db
      .select({ description: about.description })
      .from(about)
      .limit(1);
    return result[0]?.description ?? "";
  } catch {
    return "";
  }
}

export default async function AboutPage() {
  const description = await getAbout();

  return (
    <main className="flex flex-col flex-1 px-6 pb-24 md:px-10">
      <div className="max-w-4xl mx-auto w-full">
        <PageHeader
          eyebrow="03 / Profile"
          title="About"
          subtitle="Engineer, systems thinker, and builder focused on resilient web architecture & applied AI."
        >
          <Link
            href="/resume"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider border border-border-primary bg-card hover:border-accent/60 text-foreground transition-colors"
          >
            View Resume
            <FiArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </PageHeader>

        <Reveal>
          <SpotlightCard className="p-6 sm:p-9 glass-panel">
            <div className="relative z-10">
              {description ? (
                <HtmlParser
                  html={description}
                  className="prose prose-gray dark:prose-invert max-w-none text-text-secondary prose-headings:text-foreground prose-strong:text-foreground prose-a:text-foreground hover:prose-a:text-accent"
                />
              ) : (
                <div className="space-y-4">
                  <p className="text-base text-text-secondary leading-relaxed">
                    I&apos;m Shreyash Swami, a full-stack developer passionate about building clean, high-performance web applications, scalable backend systems, and intelligent AI interfaces.
                  </p>
                  <p className="text-sm text-text-muted leading-relaxed">
                    My focus spans modern React &amp; Next.js architectures, type-safe APIs, relational &amp; vector databases, and responsive interactive UI craft.
                  </p>
                </div>
              )}
            </div>
          </SpotlightCard>
        </Reveal>

        <ExperienceTimeline />
      </div>
    </main>
  );
}
