import { Linkedin } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";

const TEAM = [
  {
    name: "Aarav Mehta",
    role: "Founder & Cloud Architect",
    bio: "Ex-hyperscaler engineer. Has led 200+ migrations and recovery drills across AWS, Azure and GCP.",
    initials: "AM",
    gradient: "from-[#af9ea3] to-[#585c6d]",
  },
  {
    name: "Priya Sharma",
    role: "Head of AI & Recovery Engineering",
    bio: "Builds Sentinel's runbook brain. Obsessed with shrinking RTOs one minute at a time.",
    initials: "PS",
    gradient: "from-[#8e7b82] to-[#14141c]",
  },
  {
    name: "Rohan Iyer",
    role: "DevOps & SRE Lead",
    bio: "Kubernetes, IaC and observability specialist. Runs the game-day drills nobody forgets.",
    initials: "RI",
    gradient: "from-[#c5c8d4] to-[#3f3a46]",
  },
  {
    name: "Ananya Rao",
    role: "Digital Strategy Director",
    bio: "Turns calm infrastructure into growth — SEO, ads and brand systems that compound.",
    initials: "AR",
    gradient: "from-[#af9ea3] to-[#3f3a46]",
  },
];

export function Team() {
  return (
    <section id="team" className="noise relative overflow-hidden py-24 lg:py-32">
      <div className="aurora aurora-light left-[-12%] top-[10%] h-[420px] w-[420px] animate-drift-slow bg-[#d9ccd3]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Our members"
          title={
            <>
              Meet the people <span className="italic text-mauve-deep">on watch.</span>
            </>
          }
          description="Forty-plus engineers, designers and marketers — led by a founding team that has kept clouds calm for nearly a decade."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.1}>
              <div className="glass group h-full rounded-[1.75rem] p-6 text-center transition-transform duration-300 hover:-translate-y-1.5">
                <div
                  className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br ${m.gradient} shadow-[0_16px_30px_-12px_rgba(88,92,109,0.5)] transition-transform duration-300 group-hover:scale-105`}
                >
                  <span className="font-display text-2xl text-white">{m.initials}</span>
                </div>
                <h3 className="mt-5 font-display text-[1.4rem] text-foreground">{m.name}</h3>
                <p className="mt-0.5 text-[0.8rem] font-medium uppercase tracking-wide text-mauve-deep">
                  {m.role}
                </p>
                <p className="mt-3 text-[0.82rem] leading-relaxed text-slate-mid">{m.bio}</p>
                <span className="mt-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-slate-mid transition-colors group-hover:border-mauve-deep group-hover:text-mauve-deep">
                  <Linkedin className="h-4 w-4" />
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
