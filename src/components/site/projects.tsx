"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  GraduationCap,
  HeartPulse,
  LineChart,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Store,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

type Project = {
  client: string;
  category: "cloud" | "web" | "growth";
  categoryLabel: string;
  title: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
  result: string;
};

const PROJECTS: Project[] = [
  {
    client: "FinRest Core",
    category: "cloud",
    categoryLabel: "Cloud Recovery",
    title: "Multi-region disaster recovery for a fintech core",
    description:
      "Warm standby architecture across two AWS regions with Sentinel autopilot drills every week.",
    icon: Wallet,
    gradient: "from-[#8e7b82] to-[#3f3a46]",
    result: "RTO cut from 4h → 8 min",
  },
  {
    client: "MediSync Health",
    category: "cloud",
    categoryLabel: "Cloud Recovery",
    title: "HIPAA-ready encrypted backup vault",
    description:
      "Immutable, cross-region backup ecosystem for patient records with point-in-time restore.",
    icon: HeartPulse,
    gradient: "from-[#af9ea3] to-[#585c6d]",
    result: "Zero data loss in 3 years",
  },
  {
    client: "ShopKart India",
    category: "web",
    categoryLabel: "Web & App",
    title: "High-traffic eCommerce storefront",
    description:
      "Rebuilt on autoscaling managed cloud — festival-day spikes handled without a single crash.",
    icon: ShoppingBag,
    gradient: "from-[#c5c8d4] to-[#585c6d]",
    result: "3.2× faster checkouts",
  },
  {
    client: "EduMentor Schools",
    category: "web",
    categoryLabel: "Web & App",
    title: "Admissions platform for 14 campuses",
    description:
      "Responsive web platform with parent portal, fee workflows and recovery-safe student data.",
    icon: GraduationCap,
    gradient: "from-[#8e7b82] to-[#14141c]",
    result: "42% more admission enquiries",
  },
  {
    client: "Vistara Realty",
    category: "growth",
    categoryLabel: "Growth Marketing",
    title: "Corporate site + SEO engine",
    description:
      "New brand site with technical SEO and Google Ads program across three cities.",
    icon: LineChart,
    gradient: "from-[#af9ea3] to-[#14141c]",
    result: "1.9× qualified leads",
  },
  {
    client: "AgroNest D2C",
    category: "growth",
    categoryLabel: "Growth Marketing",
    title: "Meta Ads + retention redesign",
    description:
      "Creative testing framework and landing page system for a D2C dry-fruits brand.",
    icon: Rocket,
    result: "ROAS up to 4.1×",
    gradient: "from-[#c9bfc6] to-[#3f3a46]",
  },
];

const TABS = [
  { value: "all", label: "All" },
  { value: "cloud", label: "Cloud Recovery" },
  { value: "web", label: "Web & App" },
  { value: "growth", label: "Growth Marketing" },
] as const;

export function Projects() {
  const [tab, setTab] = useState<(typeof TABS)[number]["value"]>("all");
  const visible = PROJECTS.filter((p) => tab === "all" || p.category === tab);

  return (
    <section id="projects" className="noise relative overflow-hidden py-24 lg:py-32">
      <div className="aurora aurora-light right-[-10%] top-[20%] h-[420px] w-[420px] animate-drift bg-[#d9ccd3]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Our projects"
          title={
            <>
              Recent works, <span className="italic text-mauve-deep">quietly resilient.</span>
            </>
          }
          description="A few of the clouds we calm and the brands we help grow — from recovery-first infrastructure to websites and campaigns that convert."
        />

        <Reveal delay={0.1} className="mt-10 flex flex-wrap justify-center gap-2.5">
          {TABS.map((t) => (
            <button
              key={t.value}
              onClick={() => setTab(t.value)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-medium transition-all",
                tab === t.value
                  ? "bg-primary text-primary-foreground shadow-[0_10px_24px_-10px_rgba(27,28,34,0.6)]"
                  : "glass-soft text-slate-mid hover:text-foreground"
              )}
            >
              {t.label}
            </button>
          ))}
        </Reveal>

        <motion.div layout className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <motion.div
              layout
              key={p.client}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="glass group flex h-full flex-col overflow-hidden rounded-[1.75rem]"
            >
              {/* visual tile */}
              <div
                className={cn(
                  "noise relative flex h-44 items-end bg-gradient-to-br p-5",
                  p.gradient
                )}
              >
                <p.icon className="absolute right-5 top-5 h-10 w-10 text-white/25" />
                <div>
                  <p className="text-[0.7rem] uppercase tracking-[0.2em] text-white/60">
                    {p.categoryLabel}
                  </p>
                  <p className="mt-1 font-display text-2xl text-white">{p.client}</p>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl leading-snug text-foreground">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-mid">{p.description}</p>
                <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4">
                  <span className="text-[0.8rem] font-medium text-mauve-deep">{p.result}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-slate-mid transition-all group-hover:border-mauve-deep group-hover:bg-mauve/10 group-hover:text-mauve-deep">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <Reveal delay={0.15} className="mt-10 flex justify-center">
          <span className="inline-flex items-center gap-2 text-sm text-slate-soft">
            <Store className="h-4 w-4 text-mauve-deep" />
            And 300+ more clouds kept calm across India and beyond.
          </span>
        </Reveal>
      </div>
    </section>
  );
}
