const ITEMS = [
  "AWS",
  "Microsoft Azure",
  "Google Cloud",
  "Kubernetes",
  "Docker",
  "Terraform",
  "PostgreSQL",
  "Redis",
  "Cloudflare",
  "Linux",
  "CI/CD",
  "Prometheus",
];

export function TechMarquee() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <section aria-label="Technologies we work with" className="relative border-y border-white/50 bg-white/40 py-5">
      <div className="overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-10 pr-10">
          {doubled.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="flex items-center gap-10 whitespace-nowrap text-[0.8rem] font-semibold uppercase tracking-[0.22em] text-slate-soft"
            >
              {item}
              <span className="h-1.5 w-1.5 rounded-full bg-mauve/60" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
