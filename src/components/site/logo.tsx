import { cn } from "@/lib/utils";

type LogoProps = {
  dark?: boolean;
  className?: string;
};

export function Logo({ dark = false, className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[#c9bfc6] via-mauve to-slate-mid shadow-[0_8px_20px_-8px_rgba(142,123,130,0.7)]">
        <svg viewBox="0 0 64 64" className="h-5 w-5" aria-hidden="true">
          <path
            d="M20 40a7 7 0 0 1-.9-13.94A10 10 0 0 1 38.6 24.5 8.5 8.5 0 0 1 44 40.9a2 2 0 0 1-.5.1H21a1 1 0 0 1-1-1z"
            fill="#ffffff"
            opacity="0.95"
          />
          <circle cx="44" cy="24" r="3" fill="#ffffff" />
        </svg>
        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-emerald-400 pulse-dot" />
      </span>
      <span
        className={cn(
          "font-display text-[1.35rem] leading-none",
          dark ? "text-[#f6f5f6]" : "text-foreground"
        )}
      >
        cloudifoni
        <span className="text-mauve-deep">.</span>
      </span>
    </span>
  );
}
