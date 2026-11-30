"use client";

import { useState } from "react";
import { ArrowRight, ArrowUp, Loader2, Lock } from "lucide-react";
import { Logo } from "./logo";
import { useToast } from "@/hooks/use-toast";
import { SERVICES, SITE } from "@/lib/site";
import { scrollToId, useSiteStore } from "@/lib/store";
import { saveSubscriberToFirebase } from "@/lib/firebase-sync";

const COMPANY_LINKS = [
  { label: "About Cloudifoni", id: "about" },
  { label: "AI Console", id: "sentinel" },
  { label: "Our Projects", id: "projects" },
  { label: "Student Projects", id: "students" },
  { label: "Work Process", id: "process" },
  { label: "Team", id: "team" },
  { label: "Contact", id: "contact" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  const setAdminOpen = useSiteStore((s) => s.setAdminOpen);
  const { toast } = useToast();

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (subscribing) return;
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      toast({ title: "Please enter a valid email address", variant: "destructive" });
      return;
    }
    setSubscribing(true);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value }),
      });
      const data: { ok: boolean; error?: string } = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Failed to subscribe");
      setEmail("");
      // Mirror the subscriber into Firebase Firestore (best-effort, non-blocking).
      void saveSubscriberToFirebase(value);
      toast({
        title: "You're on the list",
        description: "One calm email a month — cloud recovery insights, no storms.",
      });
    } catch (err) {
      toast({
        title: "Could not subscribe",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "destructive",
      });
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <footer className="noise relative overflow-hidden bg-night text-white/70">
      <div className="aurora aurora-dark left-[-8%] bottom-[-30%] h-[420px] w-[420px] animate-drift bg-[#af9ea3]" />

      <div className="relative mx-auto max-w-7xl px-6 pb-[calc(2.5rem+env(safe-area-inset-bottom))] pt-16">
        {/* newsletter strip */}
        <div className="glass-dark mb-14 flex flex-col gap-5 rounded-[2rem] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="font-display text-3xl text-white">
              Drift into our <span className="italic text-[#d8c8cd]">monthly digest.</span>
            </h3>
            <p className="mt-1.5 text-sm text-white/55">
              Cloud recovery stories, uptime tips and zero spam — once a month.
            </p>
          </div>
          <form onSubmit={subscribe} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              aria-label="Email for newsletter"
              className="h-12 min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-5 text-sm text-white placeholder:text-white/35 focus:border-mauve/50 focus:outline-none focus:ring-2 focus:ring-mauve/30"
            />
            <button
              type="submit"
              disabled={subscribing}
              className="btn-sheen inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-mauve-deep to-[#585c6d] px-6 text-sm font-semibold text-white transition-opacity hover:opacity-95 disabled:opacity-60 sm:w-auto"
            >
              {subscribing ? <Loader2 className="h-4 w-4 animate-spin" /> : "Subscribe"}
              {!subscribing && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>
        </div>

        {/* columns */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              An AI recovery ecosystem and digital engineering studio from Bengaluru — keeping
              250+ businesses online, secure and growing under one calm sky.
            </p>
            <div className="mt-5 flex gap-2.5">
              {["X", "in", "ig"].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={`Cloudifoni on ${s}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[0.72rem] font-semibold text-white/60 transition-colors hover:border-mauve/50 hover:text-[#d8c8cd]"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Company links">
            <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
              Company
            </h4>
            <ul className="mt-4 space-y-2.5">
              {COMPANY_LINKS.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => scrollToId(l.id)}
                    className="text-sm text-white/55 transition-colors hover:text-[#d8c8cd]"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Service links">
            <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.slice(0, 8).map((s) => (
                <li key={s.slug}>
                  <button
                    onClick={() => scrollToId("services")}
                    className="text-left text-sm text-white/55 transition-colors hover:text-[#d8c8cd]"
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
              Reach us
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-white/55">
              <li>{SITE.address}</li>
              <li>
                <a href={`mailto:${SITE.email}`} className="hover:text-[#d8c8cd]">
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-[#d8c8cd]">
                  {SITE.phone}
                </a>
                <span className="ml-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[0.65rem] text-emerald-300">
                  24/7 hotline
                </span>
              </li>
              <li>{SITE.hours}</li>
            </ul>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-[0.78rem] text-white/45">
            © 2026 Cloudifoni. All Rights Reserved. Crafted under calm skies in Bengaluru.
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setAdminOpen(true)}
              className="inline-flex items-center gap-1.5 text-[0.78rem] text-white/45 transition-colors hover:text-[#d8c8cd]"
            >
              <Lock className="h-3 w-3" />
              Admin access
            </button>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-mauve/50 hover:text-[#d8c8cd]"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
