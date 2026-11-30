import { Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/site";

const socials = [
  { label: "X", href: "#", glyph: "M18.9 2H22l-7.03 8.03L23.25 22h-6.47l-5.06-6.62L5.9 22H2.74l7.52-8.6L1.5 2h6.64l4.57 6.05L18.9 2zm-1.13 18h1.79L7.62 3.9H5.69L17.77 20z" },
  { label: "LinkedIn", href: "#", glyph: "M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" },
  { label: "Instagram", href: "#", glyph: "M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zm0 3.68a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-10.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" },
];

export function TopBar() {
  return (
    <div className="relative z-40 hidden border-b border-white/40 bg-[#14141c] text-white/80 md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2.5 text-[0.8rem]">
        <div className="flex items-center gap-6">
          <a
            href={`mailto:${SITE.email}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            <Mail className="h-3.5 w-3.5 text-mauve" />
            {SITE.email}
          </a>
          <span className="inline-flex items-center gap-2 text-white/60">
            <MapPin className="h-3.5 w-3.5 text-mauve" />
            {SITE.address}
          </span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3" aria-label="Follow us">
            <span className="text-white/50">Follow:</span>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="transition-colors hover:text-mauve"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                  <path d={s.glyph} />
                </svg>
              </a>
            ))}
          </div>
          <span className="h-4 w-px bg-white/15" />
          <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 transition-colors hover:text-white">
            <Phone className="h-3.5 w-3.5 text-mauve" />
            <span className="text-white/50">Hotline 24/7</span>
            <span className="font-medium text-white">{SITE.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
