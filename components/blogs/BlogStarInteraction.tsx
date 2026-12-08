'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface BlogStarInteractionProps {
  slug: string;
  initialStars: number;
}

export default function BlogStarInteraction({
  slug,
  initialStars,
}: BlogStarInteractionProps) {
  const [stars, setStars] = useState(initialStars);
  const [hasStarred, setHasStarred] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let cancelled = false;
    let showTimer: ReturnType<typeof setTimeout> | undefined;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;

    Promise.resolve().then(() => {
      if (cancelled) return;
      const starred = localStorage.getItem(`starred_${slug}`);
      if (starred) {
        setHasStarred(true);
      } else {
        showTimer = setTimeout(() => setShowTooltip(true), 2000);
        hideTimer = setTimeout(() => setShowTooltip(false), 8000);
      }
    });

    return () => {
      cancelled = true;
      if (showTimer) clearTimeout(showTimer);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, [slug]);

  const handleStar = async () => {
    if (hasStarred) return;

    setStars((prev) => prev + 1);
    setHasStarred(true);
    setShowTooltip(false);
    localStorage.setItem(`starred_${slug}`, 'true');

    try {
      const res = await fetch(`/api/blogs/${slug}/star`, { method: 'POST' });
      if (!res.ok) throw new Error('Failed to star');
    } catch {
      setStars((prev) => prev - 1);
      setHasStarred(false);
      localStorage.removeItem(`starred_${slug}`);
    }
  };

  return (
    <div className="relative flex items-center">
      <div
        className={`absolute right-0 top-full mt-2 w-max bg-primary text-primary-foreground text-[10px] font-mono px-3 py-1.5 rounded-lg shadow-lg transition-all duration-300 z-10 ${
          showTooltip && !hasStarred
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 -translate-y-1 pointer-events-none'
        }`}
      >
        Enjoyed this post? Leave a star
        <div className="absolute bottom-full right-4 border-[4px] border-transparent border-b-primary" />
      </div>

      <motion.button
        whileTap={!hasStarred ? { scale: 0.9 } : undefined}
        whileHover={!hasStarred ? { scale: 1.05 } : undefined}
        onClick={handleStar}
        disabled={hasStarred}
        className={`flex items-center gap-1.5 px-3 py-1 rounded-full transition-all duration-300 text-xs font-mono ${
          hasStarred
            ? 'bg-amber-500/15 text-amber-500 border border-amber-500/30 cursor-default'
            : 'bg-card text-text-secondary hover:text-amber-500 cursor-pointer border border-border-primary hover:border-amber-500/40'
        }`}
        title={hasStarred ? 'You starred this post' : 'Star this post'}
      >
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
        <span className="font-medium">{stars}</span>
      </motion.button>
    </div>
  );
}
