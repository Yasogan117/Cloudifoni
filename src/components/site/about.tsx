import { Compass, Eye, History } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";
import { CountUp } from "./count-up";

const PILLARS = [
  {
    icon: History,
    num: "01",
    title: "8+ years of cloud craft",
    body: "Since 2018 we have helped teams across fintech, healthcare, education and commerce build and protect their online presence — through every scale-up, spike and storm.",
  },
  {
    icon: Compass,
    num: "02",
    title: "Our mission",
    body: "To give every business an AI guardian for its cloud — recovery that happens before customers notice, run by engineers who treat your uptime like their own.",
  },
  {
    icon: Eye,
    num: "03",
    title: "Our vision",
    body: "A world where no founder loses a night's sleep to data loss — where resilient infrastructure and beautiful digital experiences are simply the default.",
  },
];

const NUMBERS = [
  { end: 320, suffix: "+", label: "Projects delivered" },
  { end: 40, suffix: "+", label: "Cloud & growth experts" },
  { end: 3, suffix: "", label: "Standby regions" },
  { end: 15, suffix: " min", label: "Average recovery time" },
];

export function About() {
  return (
    <section id="about" className="noise relative overflow-hidden py-24 lg:py-32">
      <div className="aurora aurora-light right-[-12%] top-[5%] h-[440px] w-[440px] animate-drift-slow bg-[#d9ccd3]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              align="left"
              eyebrow="About Cloudifoni"
              title={
                <>
                  A recovery <span className="italic text-mauve-deep">ecosystem</span>, not just a
                  vendor.
                </>
              }
              description="Cloudifoni is a Bengaluru-based cloud and digital engineering studio built around one belief: downtime is a design flaw. We pair an AI recovery engine — Sentinel — with human experts across infrastructure, security, web development and growth, so your business stays online, found and beautiful."
            />
            <Reveal delay={0.15} className="mt-10">
              <div className="glass-soft grid grid-cols-2 gap-6 rounded-3xl p-7 sm:grid-cols-4">
                {NUMBERS.map((n) => (
                  <div key={n.label}>
                    <p className="font-display text-3xl text-foreground">
                      <CountUp end={n.end} suffix={n.suffix} />
                    </p>
                    <p className="mt-1 text-[0.75rem] leading-snug text-slate-mid">{n.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="space-y-5 lg:pt-8">
            {PILLARS.map((p, i) => (
              <Reveal key={p.num} delay={0.1 + i * 0.12}>
                <div className="glass group rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7">
                  <div className="flex items-start gap-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e7dcdfe4] to-[#cfc4ca] transition-transform duration-300 group-hover:rotate-6">
                      <p.icon className="h-5 w-5 text-mauve-deep" />
                    </span>
                    <div>
                      <div className="flex items-baseline gap-3">
                        <span className="console-mono text-slate-soft">{p.num}</span>
                        <h3 className="font-display text-2xl text-foreground">{p.title}</h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-mid">{p.body}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
