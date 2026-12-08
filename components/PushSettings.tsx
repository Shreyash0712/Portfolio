"use client";

import { useState, useEffect } from "react";
import { FaBell, FaTimes, FaCheck } from "react-icons/fa";

export function PushSettings() {
  const [isSupported, setIsSupported] = useState(false);
  const [subscription, setSubscription] = useState<PushSubscription | null>(null);
  const [loadingTopic, setLoadingTopic] = useState<"all" | "blogs" | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const publicVapidKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!;

  useEffect(() => {
    const dismissed = localStorage.getItem("push-prompt-dismissed");
    let showTimer: ReturnType<typeof setTimeout> | undefined;

    if ("serviceWorker" in navigator && "PushManager" in window) {
      navigator.serviceWorker.ready.then((reg) => {
        setIsSupported(true);
        reg.pushManager.getSubscription().then((sub) => {
          setSubscription(sub);
          if (!sub && !dismissed) {
            showTimer = setTimeout(() => setIsVisible(true), 1500);
          }
        });
      });
    }

    return () => {
      if (showTimer) clearTimeout(showTimer);
    };
  }, []);

  const urlBase64ToUint8Array = (base64String: string) => {
    const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding)
      .replace(/\-/g, "+")
      .replace(/_/g, "/");
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  };

  const subscribe = async (topic: "all" | "blogs") => {
    setLoadingTopic(topic);
    try {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        alert("Notification permission denied!");
        setLoadingTopic(null);
        return;
      }

      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicVapidKey),
      });

      await fetch("/api/push/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subscription: sub, topic }),
      });

      setSubscription(sub);
      setTimeout(() => setIsVisible(false), 3000);
    } catch (err) {
      console.error("Failed to subscribe:", err);
      alert("Failed to subscribe to push notifications.");
    } finally {
      setLoadingTopic(null);
    }
  };

  const dismiss = () => {
    setIsVisible(false);
    localStorage.setItem("push-prompt-dismissed", "true");
  };

  if (!isSupported) return null;
  if (!isVisible && !subscription) return null;
  if (!isVisible && subscription) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 md:left-6 md:translate-x-0 z-50 w-[92%] max-w-sm glass-panel rounded-2xl p-5 shadow-2xl animate-slide-up-fade">
      {!subscription ? (
        <>
          <button
            onClick={dismiss}
            className="absolute top-3.5 right-3.5 text-text-muted hover:text-foreground transition-colors p-1 cursor-pointer"
            aria-label="Close"
          >
            <FaTimes className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-start gap-3.5 mb-5">
            <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0">
              <FaBell className="text-accent text-base" />
            </div>
            <div className="pr-4">
              <h3 className="font-display font-semibold text-sm text-foreground tracking-tight">
                Stay in the loop
              </h3>
              <p className="text-xs text-text-secondary mt-1 leading-relaxed">
                Get notified when a new blog or project ships. Choose your feed:
              </p>
            </div>
          </div>

          <div className="flex gap-2 w-full">
            <button
              onClick={() => subscribe("blogs")}
              disabled={loadingTopic !== null}
              className="flex-1 bg-card border border-border-primary hover:border-accent/50 hover:bg-hover-bg text-foreground text-xs font-mono uppercase tracking-wider py-2.5 px-3 rounded-full transition-all disabled:opacity-50 flex items-center justify-center cursor-pointer"
            >
              {loadingTopic === "blogs" ? (
                <span className="w-4 h-4 border-2 border-text-muted border-t-transparent rounded-full animate-spin" />
              ) : (
                "Blogs Only"
              )}
            </button>
            <button
              onClick={() => subscribe("all")}
              disabled={loadingTopic !== null}
              className="flex-1 bg-primary text-primary-foreground hover:opacity-90 text-xs font-mono uppercase tracking-wider py-2.5 px-3 rounded-full transition-all disabled:opacity-50 flex items-center justify-center cursor-pointer"
            >
              {loadingTopic === "all" ? (
                <span className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
              ) : (
                "Everything"
              )}
            </button>
          </div>
        </>
      ) : (
        <div className="flex items-center gap-3.5 py-1">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center flex-shrink-0 text-emerald-500">
            <FaCheck className="text-base" />
          </div>
          <div>
            <p className="font-display text-sm font-semibold text-foreground">
              Successfully subscribed
            </p>
            <p className="text-xs text-text-muted">
              You&apos;re all set to receive updates.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
