import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      <p
        className={cn(
          "eyebrow mb-4 flex items-center gap-3",
          align === "center" && "justify-center",
          dark ? "text-mauve" : "text-mauve-deep"
        )}
      >
        <span className={cn("inline-block h-px w-8", dark ? "bg-mauve/60" : "bg-mauve-deep/50")} />
        {eyebrow}
        {align === "center" && (
          <span className={cn("inline-block h-px w-8", dark ? "bg-mauve/60" : "bg-mauve-deep/50")} />
        )}
      </p>
      <h2
        className={cn(
          "display-tight text-4xl sm:text-5xl",
          dark ? "text-[#f6f5f6]" : "text-foreground"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed",
            dark ? "text-white/60" : "text-slate-mid"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
