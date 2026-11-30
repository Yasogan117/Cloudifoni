"use client";

import {
  ArrowUpRight,
  Boxes,
  BrainCircuit,
  Clapperboard,
  CloudCog,
  Code2,
  DatabaseBackup,
  GraduationCap,
  PenTool,
  Server,
  ShieldCheck,
  TrendingUp,
  UsersRound,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";
import { SERVICES } from "@/lib/site";
import { scrollToId, useSiteStore } from "@/lib/store";

const ICONS: Record<string, LucideIcon> = {
  BrainCircuit,
  DatabaseBackup,
  CloudCog,
  Server,
  Workflow,
  ShieldCheck,
  Boxes,
  UsersRound,
  Code2,
  TrendingUp,
  PenTool,
  Clapperboard,
  GraduationCap,
};

export function Services() {
  const setService = useSiteStore((s) => s.setService);

  const enquire = (title: string) => {
    setService(title);
    scrollToId("contact");
  };

  return (
    <section id="services" className="noise relative overflow-hidden py-24 lg:py-32">
      <div className="aurora aurora-light left-[-14%] bottom-[0%] h-[460px] w-[460px] animate-drift bg-[#c5c8d4]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Thirteen services. One <span className="italic text-mauve-deep">quiet sky.</span>
            </>
          }
          description="From AI disaster recovery to ERP, CRM and the pixels of your storefront — everything your business needs to run, recover and grow in the cloud, delivered by one accountable team."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon] ?? CloudCog;
            const isStudentCard = service.slug === "final-year-projects";
            if (isStudentCard) {
              return (
                <Reveal key={service.slug} delay={0} className="lg:col-span-full">
                  <div className="group flex h-full flex-col gap-6 rounded-[1.75rem] bg-night p-6 text-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-24px_rgba(20,20,28,0.6)] sm:p-8 lg:flex-row lg:items-center">
                    <div className="flex items-center gap-4">
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-mauve/20 transition-transform duration-300 group-hover:rotate-6">
                        <Icon className="h-6 w-6 text-[#d8c8cd]" />
                      </span>
                      <span className="console-mono text-white/40 lg:hidden">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="font-display text-[1.55rem] leading-snug text-white">
                          {service.title}
                        </h3>
                        <span className="console-mono hidden text-white/40 lg:inline">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/60">
                        {service.description}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-wrap items-center gap-4">
                      <button
                        onClick={() => scrollToId("students")}
                        className="inline-flex items-center gap-2 rounded-full border border-mauve/40 px-5 py-2.5 text-sm font-medium text-[#d8c8cd] transition-all hover:gap-3 hover:border-mauve"
                      >
                        Explore for students
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => enquire(service.title)}
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-mauve-deep to-[#585c6d] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95"
                      >
                        Get a quote
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </Reveal>
              );
            }
            return (
              <Reveal key={service.slug} delay={(i % 3) * 0.1}>
                <div className="glass group flex h-full flex-col rounded-[1.75rem] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-24px_rgba(88,92,109,0.4)]">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#14141c] transition-transform duration-300 group-hover:rotate-6">
                      <Icon className="h-5 w-5 text-mauve" />
                    </span>
                    <span className="console-mono text-slate-soft">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[1.55rem] leading-snug text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-mid">
                    {service.description}
                  </p>
                  <button
                    onClick={() => enquire(service.title)}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-mauve-deep transition-all hover:gap-3"
                  >
                    Enquire now
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
