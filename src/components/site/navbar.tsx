"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "./logo";
import { scrollToId } from "@/lib/store";
import { initFirebaseAnalytics } from "@/lib/firebase";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Students", id: "students" },
  { label: "AI Console", id: "sentinel" },
  { label: "Projects", id: "projects" },
  { label: "Process", id: "process" },
  { label: "Team", id: "team" },
  { label: "Contact", id: "contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    initFirebaseAnalytics(); // one-time Google Analytics init in the browser
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-white/60 bg-white/70 shadow-[0_12px_40px_-18px_rgba(88,92,109,0.35)] backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4" aria-label="Main">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="cursor-pointer"
          aria-label="Cloudifoni home"
        >
          <Logo />
        </button>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => go(link.id)}
                className="rounded-full px-4 py-2 text-sm font-medium text-slate-mid transition-colors hover:bg-white/60 hover:text-foreground"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            onClick={() => go("contact")}
            className="btn-sheen hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:shadow-[0_14px_30px_-12px_rgba(27,28,34,0.6)] sm:inline-flex"
          >
            Book Free Consultation
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-white/60 backdrop-blur lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5 text-foreground" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-[#f6f5f6]">
              <SheetHeader>
                <SheetTitle className="text-left">
                  <Logo />
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Cloudifoni site navigation
                </SheetDescription>
              </SheetHeader>
              <ul className="mt-4 space-y-1 px-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => go(link.id)}
                      className="w-full rounded-2xl px-4 py-3 text-left font-display text-2xl text-foreground transition-colors hover:bg-white/70"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => go("contact")}
                className="mx-1 mt-4 inline-flex w-[calc(100%-8px)] items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
              >
                Book Free Consultation
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
