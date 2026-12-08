'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { SpotlightCard } from '@/components/motion/Reveal';

interface Comment {
  name: string;
  comment: string;
  createdAt: string;
}

interface BlogInteractionsProps {
  slug: string;
  initialComments: Comment[];
}

export default function BlogInteractions({
  slug,
  initialComments,
}: BlogInteractionsProps) {
  const [comments, setComments] = useState<Comment[]>(initialComments || []);
  const [name, setName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !commentText.trim()) return;

    setIsSubmitting(true);
    setError('');

    try {
      const res = await fetch(`/api/blogs/${slug}/comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, comment: commentText }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to post comment');
      }

      const data = await res.json();
      setComments((prev) => [...prev, data.comment]);
      setName('');
      setCommentText('');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to post comment');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div id="comments" className="mt-16 pt-12 border-t border-border-primary">
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-2 h-2 rounded-full bg-accent" />
          <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
            Discussion ({comments.length})
          </h3>
        </div>

        <SpotlightCard className="mb-10 p-6 sm:p-8 glass-panel">
          <form onSubmit={handleCommentSubmit} className="relative z-10">
            <h4 className="font-display text-lg font-semibold text-foreground mb-5">
              Leave a comment
            </h4>

            {error && (
              <div className="mb-4 p-3 bg-red-500/10 text-red-500 text-sm rounded-xl border border-red-500/20">
                {error}
              </div>
            )}

            <div className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block font-mono text-xs uppercase tracking-wider text-text-muted mb-2"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  maxLength={50}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-background border border-border-primary text-foreground placeholder-text-muted rounded-xl focus:border-accent/60 outline-none transition-all text-sm"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="comment"
                  className="block font-mono text-xs uppercase tracking-wider text-text-muted mb-2"
                >
                  Comment
                </label>
                <textarea
                  id="comment"
                  required
                  maxLength={1000}
                  rows={4}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="w-full px-4 py-3 bg-background border border-border-primary text-foreground placeholder-text-muted rounded-xl focus:border-accent/60 outline-none transition-all resize-y text-sm"
                  placeholder="Share your thoughts..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !name.trim() || !commentText.trim()}
                className="px-7 py-3 bg-primary text-primary-foreground text-xs font-mono uppercase tracking-wider font-medium rounded-full hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity cursor-pointer"
              >
                {isSubmitting ? 'Posting...' : 'Post Comment'}
              </button>
            </div>
          </form>
        </SpotlightCard>

        <div className="space-y-4">
          {comments.length === 0 ? (
            <p className="text-text-muted text-sm italic py-4">
              No comments yet. Be the first to share your thoughts.
            </p>
          ) : (
            comments.map((comment, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35 }}
                className="p-5 rounded-2xl border border-border-primary bg-card/60"
              >
                <div className="flex justify-between items-baseline mb-2 gap-4">
                  <h5 className="font-display font-semibold text-foreground">
                    {comment.name}
                  </h5>
                  <span className="font-mono text-[11px] text-text-muted tabular-nums shrink-0">
                    {formatDate(comment.createdAt)}
                  </span>
                </div>
                <p className="text-sm text-text-secondary whitespace-pre-wrap leading-relaxed">
                  {comment.comment}
                </p>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
