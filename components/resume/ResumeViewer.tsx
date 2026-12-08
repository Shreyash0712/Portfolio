"use client";

import dynamic from "next/dynamic";
import { FiArrowUpRight } from "react-icons/fi";

const DynamicPDFViewer = dynamic(() => import("./PDFViewer"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center rounded-2xl border border-border-primary bg-card py-32">
      <span className="w-5 h-5 rounded-full border-2 border-border-primary border-t-accent animate-spin mr-3" />
      <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
        Loading document...
      </span>
    </div>
  ),
});

function toDownloadUrl(url: string): string {
  try {
    const fileMatch = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (fileMatch) {
      return `https://drive.google.com/uc?export=download&id=${fileMatch[1]}`;
    }
    const openMatch = url.match(/drive\.google\.com\/open\?id=([a-zA-Z0-9_-]+)/);
    if (openMatch) {
      return `https://drive.google.com/uc?export=download&id=${openMatch[1]}`;
    }
  } catch {
    // fall through
  }
  return url;
}

export default function ResumeViewer({ url }: { url: string }) {
  if (!url) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-border-primary bg-card/60 py-28 px-6 text-center">
        <span className="font-mono text-xs uppercase tracking-widest text-text-muted mb-2">
          Document Unavailable
        </span>
        <p className="text-sm text-text-secondary">
          Resume has not been uploaded to the database yet.
        </p>
      </div>
    );
  }

  const downloadUrl = toDownloadUrl(url);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between px-4 py-2.5 rounded-full border border-border-primary bg-card/70">
        <p className="font-mono text-[11px] text-text-muted">
          If the embedded viewer fails to load, open directly:
        </p>
        <a
          href={downloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-accent hover:underline"
        >
          Direct Link
          <FiArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="rounded-2xl overflow-hidden border border-border-primary shadow-sm bg-card p-4 sm:p-8">
        <DynamicPDFViewer downloadUrl={downloadUrl} />
      </div>
    </div>
  );
}
