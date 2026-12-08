import type { Metadata } from "next";
import { db } from "@/lib/db";
import { resume } from "@/lib/schema";
import ResumeViewer from "@/components/resume/ResumeViewer";
import PageHeader from "@/components/layout/PageHeader";
import { FiDownload } from "react-icons/fi";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Resume | Shreyash Swami",
  description: "View and download my resume.",
};

async function getResumeUrl(): Promise<string> {
  try {
    const result = await db
      .select({ resume: resume.resume })
      .from(resume)
      .limit(1);
    return result[0]?.resume ?? "";
  } catch {
    return "";
  }
}

export default async function ResumePage() {
  const url = await getResumeUrl();

  return (
    <main className="flex flex-col flex-1 px-6 pb-24 md:px-10">
      <div className="max-w-4xl mx-auto w-full">
        <PageHeader
          eyebrow="05 / Credentials"
          title="Resume"
          subtitle="Curriculum vitae, technical skills, and engineering background."
        >
          {url && (
            <a
              href={(() => {
                const m = url.match(
                  /drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/
                );
                return m
                  ? `https://drive.google.com/uc?export=download&id=${m[1]}`
                  : url;
              })()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-mono uppercase tracking-wider font-medium text-primary-foreground hover:opacity-90 transition-opacity shrink-0"
            >
              <FiDownload className="w-3.5 h-3.5" />
              Download PDF
            </a>
          )}
        </PageHeader>

        <ResumeViewer url={url} />
      </div>
    </main>
  );
}
