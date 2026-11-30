import { Quote, Star } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";

const TESTIMONIALS = [
  {
    quote:
      "A payment partner's region went down during our biggest sale. Customers never noticed — Cloudifoni's failover had us back before our own team finished standing up. That is worth every rupee.",
    name: "Kavya Nair",
    title: "CTO, FinRest Core",
    initials: "KN",
  },
  {
    quote:
      "They rebuilt our hosting, backups and site in one engagement. Traffic tripled after the SEO program and the site has not had a single minute of downtime in fourteen months.",
    name: "Rahul Deshpande",
    title: "Founder, AgroNest",
    initials: "RD",
  },
  {
    quote:
      "The monthly recovery drills changed how our board thinks about risk. We stopped buying insurance against disaster and started engineering against it instead.",
    name: "Dr. Meera Kulkarni",
    title: "Director, MediSync Health",
    initials: "MK",
  },
];

export function Testimonials() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Client stories"
          title={
            <>
              Storms survived, <span className="italic text-mauve-deep">praise earned.</span>
            </>
          }
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.12}>
              <figure className="glass flex h-full flex-col rounded-[1.75rem] p-7">
                <Quote className="h-7 w-7 text-mauve" aria-hidden="true" />
                <div className="mt-3 flex gap-1" aria-label="5 star rating">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-mauve-deep text-mauve-deep" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-[0.92rem] leading-relaxed text-slate-mid">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-border/70 pt-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#c9bfc6] to-[#8e7b82] font-display text-lg text-white">
                    {t.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-[0.75rem] text-slate-soft">{t.title}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
