import { SearchCheck, PenLine, Rocket, LifeBuoy } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";

const STEPS = [
  {
    icon: SearchCheck,
    num: "Step 01",
    title: "Discovery & cloud audit",
    body: "We map your infrastructure, dependencies and risks, then design a recovery strategy around your business goals and budget.",
  },
  {
    icon: PenLine,
    num: "Step 02",
    title: "Architecture & runbook design",
    body: "Blueprints for backups, standby regions, IaC and security hardening — reviewed with your team before a single resource is touched.",
  },
  {
    icon: Rocket,
    num: "Step 03",
    title: "Deployment & recovery drills",
    body: "We ship the ecosystem and rehearse failures on purpose — controlled game-days that prove your RTO and RPO before real incidents.",
  },
  {
    icon: LifeBuoy,
    num: "Step 04",
    title: "Monitor, optimise & support",
    body: "Sentinel watches 24/7, costs are tuned monthly, and our recovery hotline stays live around the clock for incident customers.",
  },
];

export function Process() {
  return (
    <section id="process" className="relative overflow-hidden py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Work process"
          title={
            <>
              How we keep skies <span className="italic text-mauve-deep">calm.</span>
            </>
          }
          description="A proven four-step rhythm that takes you from first audit to a self-healing cloud — with zero surprises along the way."
        />

        <div className="relative mt-16">
          {/* connector line */}
          <div className="absolute left-1/2 top-8 hidden h-px w-[76%] -translate-x-1/2 bg-gradient-to-r from-transparent via-mauve/50 to-transparent lg:block" />

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((s, i) => (
              <Reveal key={s.num} delay={i * 0.12}>
                <div className="relative text-center lg:text-left">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full glass lg:mx-0">
                    <s.icon className="h-6 w-6 text-mauve-deep" />
                  </div>
                  <p className="eyebrow mt-5 text-mauve-deep">{s.num}</p>
                  <h3 className="mt-2 font-display text-[1.45rem] text-foreground">{s.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-mid">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
