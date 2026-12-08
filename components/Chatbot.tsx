"use client";

import { useChat, UIMessage } from "@ai-sdk/react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useRef, useEffect, useState } from "react";
import fpPromise from "@fingerprintjs/fingerprintjs";
import {
  FiMessageSquare,
  FiSend,
  FiLoader,
  FiX,
  FiChevronDown,
  FiZap,
} from "react-icons/fi";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const starterPrompts = [
  "What projects has Shreyash built?",
  "Tell me about his tech stack",
  "How can I contact him?",
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [visitorId, setVisitorId] = useState<string>("");

  useEffect(() => {
    const loadFingerprint = async () => {
      const fp = await fpPromise.load();
      const result = await fp.get();
      setVisitorId(result.visitorId);
    };
    loadFingerprint();
  }, []);

  const { messages, sendMessage, status, error } = useChat();
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      const t = setTimeout(() => {
        inputRef.current?.focus();
      }, 280);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setInput(e.target.value);

  const sendText = (text: string) => {
    if (!text.trim()) return;
    sendMessage(
      { text },
      { headers: visitorId ? { "x-visitor-id": visitorId } : {} }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendText(input);
    setInput("");
  };

  const isLoading = status === "submitted" || status === "streaming";
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-primary text-primary-foreground shadow-[0_12px_35px_-8px_rgba(0,0,0,0.4)] border border-border-primary/40 transition-all duration-300 cursor-pointer ${
          isOpen
            ? "opacity-0 scale-75 pointer-events-none"
            : "opacity-100 scale-100"
        }`}
        aria-label="Open AI Chat"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
        </span>
        <FiMessageSquare className="w-4 h-4" />
        <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-wider font-medium">
          Ask AI
        </span>
      </motion.button>

      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[2px]"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Off-canvas Drawer */}
      <div
        data-lenis-prevent
        className={`fixed top-0 right-0 h-[100dvh] w-full sm:w-[420px] bg-background/95 backdrop-blur-2xl border-l border-border-primary z-50 shadow-2xl flex flex-col transform transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border-primary bg-card/60">
          <div className="flex items-center gap-3">
            <div className="relative w-9 h-9 rounded-xl border border-border-primary bg-background p-1.5 overflow-hidden">
              <Image
                src="/Logo.svg"
                alt="Logo"
                fill
                className="object-contain p-1 dark:invert"
                sizes="36px"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-semibold text-sm text-foreground">
                  Portfolio Assistant
                </h3>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                RAG · Projects &amp; Writings
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-full border border-border-primary bg-card hover:bg-hover-bg transition-colors text-text-muted hover:text-foreground cursor-pointer"
            aria-label="Close AI Chat"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>

        {/* Messages Area */}
        <div
          data-lenis-prevent
          className="flex-1 overflow-y-auto p-5 space-y-4 scroll-smooth"
        >
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <div className="w-12 h-12 rounded-2xl border border-border-primary bg-card flex items-center justify-center text-accent mb-4">
                <FiZap className="w-5 h-5" />
              </div>
              <h4 className="font-display text-base font-semibold text-foreground mb-1.5">
                Ask about Shreyash&apos;s work
              </h4>
              <p className="text-xs text-text-muted max-w-xs leading-relaxed mb-6">
                Trained on his projects, articles, and engineering experience. Try one of these prompts:
              </p>

              <div className="flex flex-col gap-2 w-full max-w-xs">
                {starterPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendText(prompt)}
                    className="text-left px-3.5 py-2.5 rounded-xl border border-border-primary bg-card hover:border-accent/60 hover:bg-hover-bg text-xs text-text-secondary hover:text-foreground transition-all cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m: UIMessage) => (
            <div
              key={m.id}
              className={`flex ${
                m.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-xs"
                    : "bg-card border border-border-primary text-foreground rounded-bl-xs"
                }`}
              >
                {m.parts?.map((part, i) => {
                  if (part.type === "text") {
                    return (
                      <div
                        key={i}
                        className="prose prose-sm dark:prose-invert max-w-none prose-p:leading-relaxed prose-pre:bg-background prose-pre:border prose-pre:border-border-primary prose-pre:p-3 prose-pre:rounded-lg prose-p:text-inherit prose-headings:text-inherit prose-strong:text-inherit prose-a:text-accent"
                      >
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {part.text}
                        </ReactMarkdown>
                      </div>
                    );
                  }
                  if (part.type === "reasoning") {
                    if (!part.text?.trim()) return null;
                    return (
                      <details
                        key={i}
                        className="group mb-2.5 rounded-xl border border-border-primary bg-hover-bg/60 overflow-hidden text-xs"
                      >
                        <summary className="flex items-center gap-1.5 px-2.5 py-1.5 cursor-pointer select-none text-text-muted hover:text-foreground font-medium transition-colors list-none [&::-webkit-details-marker]:hidden">
                          <FiChevronDown className="w-3.5 h-3.5 transition-transform duration-200 -rotate-90 group-open:rotate-0" />
                          <span>Thinking process</span>
                        </summary>
                        <div className="px-2.5 py-2 border-t border-border-primary/60 text-text-muted italic leading-relaxed prose prose-xs dark:prose-invert max-w-none">
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {part.text}
                          </ReactMarkdown>
                        </div>
                      </details>
                    );
                  }
                  return null;
                })}
              </div>
            </div>
          ))}

          {isLoading && messages[messages.length - 1]?.role === "user" && (
            <div className="flex justify-start">
              <div className="max-w-[85%] rounded-2xl px-4 py-3 text-xs font-mono bg-card border border-border-primary text-text-secondary rounded-bl-xs flex items-center gap-2">
                <FiLoader className="w-3.5 h-3.5 animate-spin text-accent" />
                <span>Thinking...</span>
              </div>
            </div>
          )}

          {error && (
            <div className="flex justify-start">
              <div className="max-w-[85%] rounded-2xl px-4 py-3 text-xs bg-red-500/10 border border-red-500/20 text-red-500 rounded-bl-xs">
                {(() => {
                  try {
                    return JSON.parse(error.message).error || error.message;
                  } catch {
                    return error.message || "An error occurred";
                  }
                })()}
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-border-primary bg-card/60 pb-7 lg:pb-4">
          <form
            onSubmit={handleSubmit}
            className={`flex items-center gap-2 bg-background border border-border-primary rounded-full p-1.5 pl-4 transition-all ${
              isLoading
                ? "opacity-60 cursor-not-allowed"
                : "focus-within:border-accent/60"
            }`}
          >
            <input
              ref={inputRef}
              value={input}
              onChange={handleInputChange}
              placeholder={isLoading ? "Generating response..." : "Ask anything..."}
              className="flex-1 bg-transparent border-none outline-none text-sm placeholder:text-text-muted py-1.5 disabled:cursor-not-allowed text-foreground"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="p-2.5 rounded-full bg-primary text-primary-foreground disabled:opacity-40 disabled:cursor-not-allowed transition-opacity hover:opacity-90 cursor-pointer"
              aria-label="Send message"
            >
              <FiSend className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
