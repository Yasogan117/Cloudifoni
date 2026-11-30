"use client";

import {
  ArrowUpRight,
  BadgeCheck,
  Code2,
  Cpu,
  FileText,
  MessagesSquare,
  Presentation,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";
import { scrollToId, useSiteStore } from "@/lib/store";

const STATS = [
  { value: "500+", label: "Projects delivered" },
  { value: "40+", label: "Colleges across Karnataka" },
  { value: "15 days", label: "Average delivery time" },
  { value: "98%", label: "First-review pass rate" },
];

type Include = { icon: LucideIcon; title: string; body: string };

const INCLUDES: Include[] = [
  {
    icon: Code2,
    title: "Working project",
    body: "A fully functional project with clean code, sample data and a live walkthrough before your internal review.",
  },
  {
    icon: FileText,
    title: "Documentation & report",
    body: "Abstract, SRS, ER diagrams, flowcharts and a plagiarism-checked final report — formatted to your college template.",
  },
  {
    icon: Presentation,
    title: "PPT & demo video",
    body: "Review-ready presentation slides plus a recorded demo video you can submit and screen during evaluation.",
  },
  {
    icon: MessagesSquare,
    title: "Viva & mentor support",
    body: "One-on-one mentor sessions, expected question banks and a mock viva so you answer the panel with confidence.",
  },
  {
    icon: BadgeCheck,
    title: "Plagiarism-work",
    body: "Original builds with a similarity report on request — IEEE-paper-based and publication-assisted options available.",
  },
  {
    icon: Cpu,
    title: "Any domain, your choice",
    body: "AI/ML, Deep Learning, IoT & Arduino, Android & Flutter, full-stack web, Blockchain, Cybersecurity and more.",
  },
];

const DOMAINS = [
  "Python",
  "Machine Learning",
  "Deep Learning",
  "IoT & Arduino",
  "Android / Flutter",
  "React & Next.js",
  "Java",
  "PHP & Laravel",
  "Blockchain",
  "Cybersecurity",
];

const STEPS = [
  {
    title: "Share your abstract",
    body: "Send your idea, domain and college requirements — or pick from our curated IEEE project bank.",
  },
  {
    title: "We build it",
    body: "A dedicated engineer develops your project with weekly progress demos over WhatsApp and Google Meet.",
  },
  {
    title: "Docs & training",
    body: "You receive the report, PPT, source code and a full walkthrough session — everything in your format.",
  },
  {
    title: "Viva ready",
    body: "Mock viva with expected questions, and we stay available until your final review is cleared.",
  },
];

export function Students() {
  const setService = useSiteStore((s) => s.setService);

  const enquire = () => {
    setService("Final Year Student Projects");
    scrollToId("contact");
  };

  return (
    <section id="students" className="noise relative overflow-hidden py-24 lg:py-32">
      <div className="aurora aurora-light right-[-12%] top-[8%] h-[440px] w-[440px] animate-drift bg-[#c5c8d4]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="For final year students"
          title={
            <>
              We develop your{" "}
              <span className="italic text-mauve-deep">final-year project</span> — top to bottom.
            </>
          }
          description="From abstract to working demo: Cloudifoni builds complete academic projects for BE, B.Tech, Diploma, BCA and MCA students — with the documentation, PPT and viva preparation your panel expects."
        />

        {/* stats strip */}
        <Reveal delay={0.15}>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="glass-soft rounded-2xl px-5 py-4 text-center">
                <p className="font-display text-3xl text-foreground">{s.value}</p>
                <p className="mt-1 text-[0.72rem] uppercase tracking-[0.16em] text-slate-soft">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* what you get */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INCLUDES.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 0.1}>
              <div className="glass group flex h-full flex-col rounded-[1.75rem] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-24px_rgba(88,92,109,0.4)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#14141c] transition-transform duration-300 group-hover:rotate-6">
                  <item.icon className="h-5 w-5 text-mauve" />
                </span>
                <h3 className="mt-5 font-display text-[1.4rem] leading-snug text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-mid">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* domains */}
        <Reveal delay={0.1}>
          <div className="mt-12">
            <p className="text-center text-[0.72rem] uppercase tracking-[0.22em] text-slate-soft">
              Domains &amp; technologies we build in
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              {DOMAINS.map((d) => (
                <span
                  key={d}
                  className="rounded-full border border-white/60 bg-white/60 px-4 py-1.5 text-[0.8rem] font-medium text-slate-mid transition-colors hover:border-mauve/50 hover:text-mauve-deep"
                >
                  {d}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* process timeline */}
        <div className="mt-16">
          <Reveal>
            <h3 className="text-center font-display text-3xl text-foreground">
              How your project gets built
            </h3>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08}>
                <div className="glass-soft relative h-full rounded-2xl p-5">
                  <span className="console-mono text-sm text-mauve-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h4 className="mt-2 font-display text-xl text-foreground">{step.title}</h4>
                  <p className="mt-2 text-[0.83rem] leading-relaxed text-slate-mid">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* CTA banner */}
        <Reveal delay={0.1}>
          <div className="noise relative mt-16 overflow-hidden rounded-[2rem] border border-white/10 bg-night p-6 shadow-[0_40px_90px_-40px_rgba(11,11,16,0.65)] sm:p-8">
            <div className="aurora aurora-dark right-[-6%] top-[-45%] h-[320px] w-[320px] animate-drift bg-[#af9ea3]" />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h3 className="font-display text-3xl text-white">
                  Deadline near? <span className="italic text-[#d8c8cd]">We deliver fast.</span>
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/70">
                  Tell us your domain, college guidelines and submission date — a senior engineer
                  replies with a quote and a free abstract shortlist within one business day.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  onClick={enquire}
                  className="btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-mauve-deep to-[#585c6d] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-10px_rgba(142,123,130,0.75)] transition-opacity hover:opacity-95"
                >
                  Get a project quote
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => scrollToId("services")}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-medium text-white/80 transition-colors hover:border-mauve/60 hover:text-[#d8c8cd]"
                >
                  See all services
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
