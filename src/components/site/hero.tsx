"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  Database,
  Globe2,
  ShieldCheck,
} from "lucide-react";
import { CountUp } from "./count-up";
import { scrollToId } from "@/lib/store";

const RING_C = 2 * Math.PI * 34;

function useVitals() {
  const [vitals, setVitals] = useState({
    readiness: 98.4,
    snapshots: 14203,
    lastSnapshot: "2 min ago",
    rto: "4m 12s",
  });

  useEffect(() => {
    const id = setInterval(() => {
      setVitals((v) => ({
        readiness: Math.min(99.6, Math.max(97.2, v.readiness + (Math.random() - 0.5) * 0.6)),
        snapshots: v.snapshots + Math.floor(Math.random() * 3),
        lastSnapshot: Math.random() > 0.75 ? "just now" : v.lastSnapshot === "just now" ? "1 min ago" : v.lastSnapshot,
        rto: v.rto,
      }));
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return vitals;
}

function SentinelPreview() {
  const vitals = useVitals();
  const dashOffset = RING_C * (1 - vitals.readiness / 100);

  return (
    <div className="relative">
      {/* floating chips */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="glass absolute -left-4 top-10 z-10 hidden items-center gap-2.5 rounded-2xl px-4 py-3 sm:flex lg:-left-10"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14141c]">
          <BrainCircuit className="h-4 w-4 text-mauve" />
        </span>
        <div>
          <p className="text-xs font-semibold text-foreground">AI Autopilot</p>
          <p className="flex items-center gap-1.5 text-[0.7rem] text-emerald-600">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 pulse-dot" />
            Watching 24/7
          </p>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="glass absolute -right-3 bottom-16 z-10 hidden items-center gap-2.5 rounded-2xl px-4 py-3 sm:flex lg:-right-8"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-mauve/25">
          <Activity className="h-4 w-4 text-mauve-deep" />
        </span>
        <div>
          <p className="text-xs font-semibold text-foreground">Last real-world RTO</p>
          <p className="console-mono text-[0.7rem] text-slate-mid">{vitals.rto}</p>
        </div>
      </motion.div>

      {/* main console card */}
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 1, delay: 0.35, ease: [0.21, 0.5, 0.2, 1] }}
        className="glass relative overflow-hidden rounded-[2rem] p-5 sm:p-6"
      >
        {/* header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#14141c]">
              <BrainCircuit className="h-4.5 w-4.5 text-mauve" />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">Cloudifoni Sentinel</p>
              <p className="text-[0.7rem] text-slate-mid">Recovery ecosystem · ap-south-1</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[0.7rem] font-medium text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 pulse-dot" />
            All systems calm
          </span>
        </div>

        <div className="my-5 h-px bg-gradient-to-r from-transparent via-slate-mid/20 to-transparent" />

        {/* ring + metrics */}
        <div className="grid grid-cols-[auto_1fr] items-center gap-4 sm:gap-6">
          <div className="relative h-24 w-24 sm:h-[104px] sm:w-[104px]">
            <svg viewBox="0 0 84 84" className="h-full w-full -rotate-90">
              <circle cx="42" cy="42" r="34" fill="none" stroke="#e8e3e7" strokeWidth="7" />
              <motion.circle
                cx="42"
                cy="42"
                r="34"
                fill="none"
                stroke="url(#ringGrad)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={RING_C}
                initial={{ strokeDashoffset: RING_C }}
                animate={{ strokeDashoffset: dashOffset }}
                transition={{ duration: 1.6, ease: "easeOut" }}
              />
              <defs>
                <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#c9bfc6" />
                  <stop offset="60%" stopColor="#af9ea3" />
                  <stop offset="100%" stopColor="#585c6d" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-2xl text-foreground">
                {vitals.readiness.toFixed(1)}%
              </span>
              <span className="text-[0.6rem] uppercase tracking-widest text-slate-soft">
                readiness
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="inline-flex items-center gap-2 text-slate-mid">
                <Database className="h-3.5 w-3.5 text-mauve-deep" /> Encrypted snapshots
              </span>
              <span className="console-mono text-foreground">{vitals.snapshots.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="inline-flex items-center gap-2 text-slate-mid">
                <ShieldCheck className="h-3.5 w-3.5 text-mauve-deep" /> Immutable vault
              </span>
              <span className="text-[0.8rem] font-medium text-emerald-700">verified</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="inline-flex items-center gap-2 text-slate-mid">
                <Globe2 className="h-3.5 w-3.5 text-mauve-deep" /> Regions standing by
              </span>
              <span className="console-mono text-foreground">3</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="inline-flex items-center gap-2 text-slate-mid">
                <CheckCircle2 className="h-3.5 w-3.5 text-mauve-deep" /> Last snapshot
              </span>
              <span className="console-mono text-foreground">{vitals.lastSnapshot}</span>
            </div>
          </div>
        </div>

        {/* sparkline */}
        <div className="mt-5 rounded-2xl border border-white/60 bg-white/40 p-4">
          <div className="flex items-center justify-between">
            <p className="text-[0.7rem] uppercase tracking-widest text-slate-soft">
              Recovery time trend · 30 days
            </p>
            <p className="console-mono text-[0.7rem] text-emerald-700">-38%</p>
          </div>
          <svg viewBox="0 0 320 56" className="mt-2 h-14 w-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#af9ea3" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#af9ea3" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,38 C30,34 45,42 70,36 S120,20 150,26 S210,30 240,16 S290,12 320,8 L320,56 L0,56 Z"
              fill="url(#sparkFill)"
            />
            <motion.path
              d="M0,38 C30,34 45,42 70,36 S120,20 150,26 S210,30 240,16 S290,12 320,8"
              fill="none"
              stroke="#8e7b82"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.4, delay: 0.8, ease: "easeInOut" }}
            />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}

const STATS = [
  { value: 8, suffix: "+", label: "Years engineering cloud" },
  { value: 250, suffix: "+", label: "Teams under our sky" },
  { value: 12847, suffix: "", label: "Recoveries automated" },
  { value: 99.99, suffix: "%", label: "Uptime SLA", decimals: 2 },
];

export function Hero() {
  return (
    <section className="noise relative overflow-hidden">
      {/* aurora atmosphere */}
      <div className="aurora aurora-light left-[-10%] top-[-20%] h-[520px] w-[520px] animate-drift bg-[#d9ccd3]" />
      <div className="aurora aurora-light right-[-8%] top-[10%] h-[560px] w-[560px] animate-drift-slow bg-[#af9ea3]" />
      <div className="aurora aurora-light bottom-[-30%] left-[30%] h-[480px] w-[480px] animate-drift bg-[#c5c8d4]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-28 lg:pt-24">
        {/* copy */}
        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="eyebrow mb-6 inline-flex items-center gap-3 text-mauve-deep"
          >
            <span className="inline-block h-px w-10 bg-mauve-deep/50" />
            AI recovery ecosystems
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="display-tight text-[clamp(2.7rem,11vw,3.4rem)] text-foreground sm:text-7xl lg:text-[5.2rem]"
          >
            Calm skies for
            <br />
            <span className="italic text-mauve-deep">your cloud.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-slate-mid"
          >
            Cloudifoni is an AI-powered recovery ecosystem — disaster recovery that heals itself,
            managed cloud that scales itself, and a full digital team that grows your business.
            All under one quiet, watchful sky.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              onClick={() => scrollToId("contact")}
              className="btn-sheen inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-medium text-primary-foreground transition-all hover:shadow-[0_18px_40px_-14px_rgba(27,28,34,0.65)]"
            >
              Book Free Consultation
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => scrollToId("sentinel")}
              className="glass inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-medium text-foreground transition-transform hover:scale-[1.02]"
            >
              Meet Sentinel — AI Console
              <ArrowDown className="h-4 w-4 text-mauve-deep" />
            </button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-7 text-sm text-slate-soft"
          >
            Trusted by 250+ teams across fintech, healthcare & commerce
          </motion.p>
        </div>

        {/* console preview */}
        <div className="relative z-10 lg:pl-6">
          <SentinelPreview />
        </div>
      </div>

      {/* stats strip */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="glass-soft grid grid-cols-2 gap-y-8 rounded-[2rem] px-6 py-7 sm:grid-cols-4 sm:px-8 sm:py-8"
        >
          {STATS.map((s) => (
            <div key={s.label} className="text-center sm:text-left">
              <p className="font-display text-3xl text-foreground sm:text-[2.6rem]">
                <CountUp end={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
              </p>
              <p className="mt-1 text-[0.8rem] text-slate-mid">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
