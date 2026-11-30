"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { formatDistanceToNowStrict } from "date-fns";
import {
  BrainCircuit,
  ChevronDown,
  Clock,
  HeartPulse,
  Loader2,
  Lock,
  Play,
  Radar,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";
import { saveRecoveryEventToFirebase } from "@/lib/firebase-sync";

type RecoveryStep = { title: string; detail: string; durationMinutes: number };
type RecoveryPlan = {
  severity: "critical" | "high" | "medium";
  summary: string;
  rtoMinutes: number;
  rpoMinutes: number;
  steps: RecoveryStep[];
};
type FeedEvent = {
  id: string;
  scenario: string;
  severity: string;
  rtoMinutes: number;
  rpoMinutes: number;
  createdAt: string;
};

const PRESETS = [
  { value: "region", label: "Primary region outage", scenario: "Primary cloud region outage in ap-south-1 taking production offline" },
  { value: "ransomware", label: "Ransomware attack", scenario: "Ransomware attack encrypting production volumes and databases" },
  { value: "db", label: "Database corruption", scenario: "PostgreSQL database corruption discovered after a failed migration" },
  { value: "deletion", label: "Accidental deletion", scenario: "Accidental deletion of a production storage bucket by a deploy script" },
  { value: "ddos", label: "DDoS attack", scenario: "Volumetric DDoS attack flooding the checkout endpoint" },
];

const STAGES = [
  "Establishing secure tunnel to Sentinel…",
  "Scanning 14,203 immutable snapshots…",
  "Correlating failure signature with past incidents…",
  "Composing recovery runbook…",
];

const SEVERITY_STYLES: Record<string, string> = {
  critical: "bg-red-500/15 text-red-300 border-red-400/30",
  high: "bg-amber-500/15 text-amber-200 border-amber-400/30",
  medium: "bg-mauve/15 text-[#d8c8cd] border-mauve/30",
};

const SEVERITY_DOT: Record<string, string> = {
  critical: "bg-red-400",
  high: "bg-amber-300",
  medium: "bg-mauve",
};

const PILLARS = [
  {
    icon: Clock,
    title: "Recover in minutes, not hours",
    body: "Median recovery time of 15 minutes across 12,847 automated incidents — customers rarely notice anything happened.",
  },
  {
    icon: Lock,
    title: "Security-first by design",
    body: "AES-256 encryption, immutable backups, IAM hardening and ISO 27001-aligned processes on every engagement.",
  },
  {
    icon: Users,
    title: "One team for cloud + growth",
    body: "Infrastructure, security, web and marketing under one roof — no vendor ping-pong during your worst day.",
  },
];

function SentinelConsole() {
  const [preset, setPreset] = useState<string>("region");
  const [scenario, setScenario] = useState(PRESETS[0].scenario);
  const [loading, setLoading] = useState(false);
  const [stage, setStage] = useState(0);
  const [plan, setPlan] = useState<RecoveryPlan | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [runId, setRunId] = useState(0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => timersRef.current.forEach((t) => window.clearInterval(t));
  }, []);

  const startStages = () => {
    timersRef.current.forEach((t) => window.clearInterval(t));
    timersRef.current = [];
    setStage(0);
    const id = window.setInterval(() => {
      setStage((s) => (s + 1) % STAGES.length);
    }, 1500);
    timersRef.current.push(id);
  };

  const stopStages = () => {
    timersRef.current.forEach((t) => window.clearInterval(t));
    timersRef.current = [];
  };

  const run = async () => {
    if (loading) return;
    setLoading(true);
    setPlan(null);
    setError(null);
    startStages();
    setRunId((n) => n + 1);
    try {
      const res = await fetch("/api/recovery/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scenario: scenario.trim() }),
      });
      const data: {
        ok: boolean;
        plan?: RecoveryPlan;
        eventId?: string;
        error?: string;
      } = await res.json();
      if (!res.ok || !data.ok || !data.plan) {
        throw new Error(data.error ?? "Sentinel could not compose a plan.");
      }
      setPlan(data.plan);
      // Mirror the recovery run into Firebase Firestore (best-effort, non-blocking).
      void saveRecoveryEventToFirebase({
        scenario: scenario.trim(),
        plan: data.plan,
        eventId: data.eventId ?? "",
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please retry.");
    } finally {
      stopStages();
      setLoading(false);
    }
  };

  const onPresetChange = (value: string) => {
    setPreset(value);
    const found = PRESETS.find((p) => p.value === value);
    if (found) setScenario(found.scenario);
  };

  const totalStepMinutes = plan?.steps.reduce((a, s) => a + s.durationMinutes, 0) ?? 0;

  return (
    <div className="glass-dark relative overflow-hidden rounded-[2rem] p-5 sm:p-7">
      {/* scanline while loading */}
      {loading && (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 overflow-hidden">
          <div className="h-16 w-full animate-scan bg-gradient-to-b from-transparent via-mauve/25 to-transparent" />
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-mauve/20">
            <BrainCircuit className="h-5 w-5 text-[#d8c8cd]" />
          </span>
          <div>
            <p className="text-sm font-semibold text-white">Sentinel AI Console</p>
            <p className="text-[0.7rem] text-white/45">Live disaster-recovery planner</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[0.7rem] text-white/70">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-dot" />
          online
        </span>
      </div>

      <div className="my-5 hairline-dark" />

      <label className="text-[0.7rem] uppercase tracking-[0.2em] text-white/50">
        Failure scenario
      </label>
      <Select value={preset} onValueChange={onPresetChange} disabled={loading}>
        <SelectTrigger className="mt-2 w-full rounded-2xl border-white/15 bg-white/5 text-white hover:bg-white/10">
          <SelectValue placeholder="Choose a scenario" />
        </SelectTrigger>
        <SelectContent className="rounded-2xl border-white/10 bg-[#16161f] text-white">
          {PRESETS.map((p) => (
            <SelectItem key={p.value} value={p.value} className="focus:bg-white/10 focus:text-white">
              {p.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <label className="mt-4 block text-[0.7rem] uppercase tracking-[0.2em] text-white/50">
        Describe it your way
      </label>
      <textarea
        value={scenario}
        onChange={(e) => setScenario(e.target.value)}
        rows={2}
        maxLength={400}
        disabled={loading}
        placeholder="e.g. our Kubernetes cluster lost etcd quorum during a network partition"
        className="mt-2 w-full resize-none rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-mauve/50 focus:outline-none focus:ring-2 focus:ring-mauve/30 disabled:opacity-60"
      />

      <button
        onClick={run}
        disabled={loading || scenario.trim().length < 4}
        className="btn-sheen mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-mauve-deep to-[#585c6d] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sentinel is working…
          </>
        ) : (
          <>
            <Play className="h-4 w-4" />
            Run AI diagnosis
          </>
        )}
      </button>

      {/* stage console */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-4">
              {STAGES.slice(0, stage + 1).map((s, i) => (
                <p key={s} className={cn("console-mono flex items-center gap-2 py-0.5", i === stage ? "text-[#d8c8cd]" : "text-white/35")}>
                  {i < stage ? (
                    <Radar className="h-3 w-3 text-emerald-400" />
                  ) : (
                    <Loader2 className="h-3 w-3 animate-spin text-mauve" />
                  )}
                  {s}
                </p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <p className="mt-4 rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </p>
      )}

      {/* plan result */}
      <AnimatePresence>
        {plan && (
          <motion.div
            key={runId}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className={cn("rounded-full border px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-wider", SEVERITY_STYLES[plan.severity])}>
                {plan.severity} severity
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[0.7rem] text-white/80">
                <Clock className="h-3 w-3 text-mauve" /> RTO {plan.rtoMinutes} min
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[0.7rem] text-white/80">
                <HeartPulse className="h-3 w-3 text-mauve" /> RPO {plan.rpoMinutes} min
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/85">{plan.summary}</p>
            <div className="mt-4 space-y-3">
              {plan.steps.map((step, i) => (
                <motion.div
                  key={`${runId}-${i}`}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.12 }}
                  className="flex gap-3.5"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-mauve/40 bg-mauve/15 console-mono text-[#d8c8cd]">
                    {i + 1}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-sm font-medium text-white">{step.title}</p>
                      <span className="console-mono shrink-0 text-white/45">
                        {step.durationMinutes}m
                      </span>
                    </div>
                    <p className="mt-1 text-[0.8rem] leading-relaxed text-white/55">{step.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
              <p className="inline-flex items-center gap-2 text-[0.75rem] text-white/60">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Runbook logged to the Cloudifoni vault
              </p>
              <p className="console-mono text-[0.75rem] text-[#d8c8cd]">
                Σ {totalStepMinutes} min · target {plan.rtoMinutes} min
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function LiveFeed() {
  const [events, setEvents] = useState<FeedEvent[] | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/recovery/events");
        const data: { ok: boolean; events: FeedEvent[] } = await res.json();
        if (cancelled) return;
        setEvents(data.ok ? data.events : []);
      } catch {
        if (!cancelled) setEvents([]);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [refreshKey]);

  const refresh = useCallback(() => {
    setEvents(null);
    setRefreshKey((k) => k + 1);
  }, []);

  return (
    <Reveal delay={0.1}>
      <div className="glass-dark rounded-[2rem] p-5 sm:p-7">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-mauve/20">
              <Radar className="h-4 w-4 text-[#d8c8cd]" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">Live recovery feed</p>
              <p className="text-[0.7rem] text-white/45">Recent runbooks composed by Sentinel</p>
            </div>
          </div>
          <button
            onClick={refresh}
            className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[0.7rem] text-white/70 transition-colors hover:bg-white/10"
          >
            refresh
          </button>
        </div>
        <div className="mt-4 max-h-64 space-y-2.5 overflow-y-auto pr-1">
          {events === null ? (
            <div className="space-y-2.5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-14 animate-pulse rounded-2xl bg-white/5" />
              ))}
            </div>
          ) : events.length === 0 ? (
            <p className="py-6 text-center text-sm text-white/45">
              No recovery events yet — run a diagnosis above and it will appear here.
            </p>
          ) : (
            events.map((e) => (
              <div
                key={e.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className={cn("h-2 w-2 shrink-0 rounded-full", SEVERITY_DOT[e.severity] ?? "bg-mauve")} />
                  <p className="truncate text-sm text-white/85">{e.scenario}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3 text-[0.7rem] text-white/45">
                  <span className="console-mono">RTO {e.rtoMinutes}m</span>
                  <span>{formatDistanceToNowStrict(new Date(e.createdAt), { addSuffix: true })}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </Reveal>
  );
}

export function RecoveryLab() {
  return (
    <section id="sentinel" className="noise relative overflow-hidden bg-night py-24 lg:py-32">
      {/* dark aurora */}
      <div className="aurora aurora-dark left-[-10%] top-[-10%] h-[500px] w-[500px] animate-drift bg-[#af9ea3]" />
      <div className="aurora aurora-dark bottom-[-15%] right-[-5%] h-[520px] w-[520px] animate-drift-slow bg-[#6d5a75]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-16">
          {/* left copy */}
          <div className="lg:pt-6">
            <Reveal>
              <p className="eyebrow mb-4 flex items-center gap-3 text-mauve">
                <span className="inline-block h-px w-8 bg-mauve/60" />
                The Lucid console
              </p>
              <h2 className="display-tight text-4xl text-[#f6f5f6] sm:text-5xl">
                Meet <span className="italic text-[#d8c8cd]">Sentinel</span> — the AI that
                fights your fires.
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/60">
                Pick a disaster, and Sentinel composes a calm, step-by-step recovery runbook —
                the same engine that guards production clouds for 250+ teams. Every plan is
                logged to the Cloudifoni vault below, in real time.
              </p>
            </Reveal>

            <div className="mt-9 space-y-4">
              {PILLARS.map((p, i) => (
                <Reveal key={p.title} delay={0.12 + i * 0.1}>
                  <div className="glass-dark-soft flex items-start gap-4 rounded-2xl p-4.5 px-5 py-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mauve/15">
                      <p.icon className="h-4.5 w-4.5 text-[#d8c8cd]" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-white">{p.title}</h3>
                      <p className="mt-1 text-[0.82rem] leading-relaxed text-white/55">{p.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.3} className="mt-8">
              <div className="glass-dark inline-flex items-center gap-3 rounded-full px-5 py-3">
                <ChevronDown className="h-4 w-4 text-mauve" />
                <p className="text-[0.8rem] text-white/60">
                  Try it now — no signup, no cloud credentials needed.
                </p>
              </div>
            </Reveal>
          </div>

          {/* console */}
          <Reveal delay={0.15}>
            <SentinelConsole />
          </Reveal>
        </div>

        {/* live feed */}
        <div className="mt-10 lg:mt-14">
          <LiveFeed />
        </div>
      </div>
    </section>
  );
}
