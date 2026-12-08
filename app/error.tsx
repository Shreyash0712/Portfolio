"use client";

import { useEffect } from "react";
import Link from "next/link";
import { FiAlertTriangle, FiRefreshCw, FiHome } from "react-icons/fi";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
      <div className="w-14 h-14 bg-red-500/10 border border-red-500/25 rounded-2xl flex items-center justify-center mb-6 text-red-500">
        <FiAlertTriangle className="w-6 h-6" />
      </div>

      <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3 tracking-tight">
        Something went wrong
      </h2>
      <p className="text-text-secondary mb-8 max-w-md mx-auto text-sm sm:text-base leading-relaxed">
        An unexpected error occurred while rendering this page.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 items-center">
        <button
          onClick={() => reset()}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground text-xs font-mono uppercase tracking-wider rounded-full hover:opacity-90 transition-opacity w-full sm:w-auto cursor-pointer"
        >
          <FiRefreshCw className="w-3.5 h-3.5" />
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-card text-foreground border border-border-primary text-xs font-mono uppercase tracking-wider rounded-full hover:bg-hover-bg transition-colors w-full sm:w-auto"
        >
          <FiHome className="w-3.5 h-3.5" />
          Return to home
        </Link>
      </div>
    </div>
  );
}
