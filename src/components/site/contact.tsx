"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Reveal } from "./reveal";
import { SERVICES, SITE } from "@/lib/site";
import { useSiteStore } from "@/lib/store";
import { saveEnquiryToFirebase } from "@/lib/firebase-sync";

const PROMISES = [
  { icon: Sparkles, text: "Free business consultation — no strings attached" },
  { icon: ShieldCheck, text: "Custom cloud recovery & branding solutions" },
  { icon: Users, text: "SEO, Google Ads & Meta Ads experts in-house" },
  { icon: Clock, text: "Fast response with dedicated support engineers" },
];

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  message: "",
};

export function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const storedService = useSiteStore((s) => s.service);
  const { toast } = useToast();

  useEffect(() => {
    if (storedService) {
      setForm((f) => ({ ...f, service: storedService }));
    }
  }, [storedService]);

  const set = (key: keyof typeof EMPTY) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    if (form.name.trim().length < 2) {
      toast({ title: "Please share your name", variant: "destructive" });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      toast({ title: "Please enter a valid email address", variant: "destructive" });
      return;
    }
    if (form.message.trim().length < 10) {
      toast({ title: "Tell us a little more (10+ characters)", variant: "destructive" });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data: { ok: boolean; error?: string } = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Failed to send");
      const payload = { ...form };
      setSubmitted(true);
      setForm(EMPTY);
      // Mirror the enquiry into Firebase Firestore (best-effort, non-blocking).
      void saveEnquiryToFirebase(payload);
      toast({
        title: "Message received",
        description: "Our team will reach out within one business day. Welcome to calm skies.",
      });
    } catch (err) {
      toast({
        title: "Could not send your message",
        description: err instanceof Error ? err.message : "Please try again in a moment.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="noise relative overflow-hidden py-24 lg:py-32">
      <div className="aurora aurora-light right-[-10%] bottom-[-10%] h-[480px] w-[480px] animate-drift bg-[#af9ea3]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          {/* left: pitch + contact cards */}
          <div>
            <Reveal>
              <p className="eyebrow mb-4 flex items-center gap-3 text-mauve-deep">
                <span className="inline-block h-px w-8 bg-mauve-deep/50" />
                Book an appointment
              </p>
              <h2 className="display-tight text-4xl sm:text-5xl">
                Let&apos;s build your <span className="italic text-mauve-deep">digital success</span>{" "}
                together.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-slate-mid">
                Whether you need AI disaster recovery, ERP or CRM, a new website or a full
                growth program — tell us where it hurts. A senior engineer (never a salesperson)
                replies within one business day.
              </p>
            </Reveal>

            <ul className="mt-8 space-y-3.5">
              {PROMISES.map((p, i) => (
                <Reveal key={p.text} delay={0.1 + i * 0.08}>
                  <li className="flex items-center gap-3 text-sm text-foreground">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-mauve/15">
                      <p.icon className="h-4 w-4 text-mauve-deep" />
                    </span>
                    {p.text}
                  </li>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.3} className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="glass-soft rounded-2xl p-5">
                <MapPin className="h-5 w-5 text-mauve-deep" />
                <p className="mt-3 text-[0.7rem] uppercase tracking-[0.2em] text-slate-soft">
                  Visit us
                </p>
                <p className="mt-1 text-sm leading-snug text-foreground">{SITE.address}</p>
              </div>
              <div className="glass-soft rounded-2xl p-5">
                <Phone className="h-5 w-5 text-mauve-deep" />
                <p className="mt-3 text-[0.7rem] uppercase tracking-[0.2em] text-slate-soft">
                  Call anytime
                </p>
                <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="mt-1 block text-sm text-foreground hover:text-mauve-deep">
                  {SITE.phone}
                </a>
                <a href={`tel:${SITE.altPhone.replace(/\s/g, "")}`} className="text-sm text-foreground hover:text-mauve-deep">
                  {SITE.altPhone}
                </a>
              </div>
              <div className="glass-soft rounded-2xl p-5">
                <Mail className="h-5 w-5 text-mauve-deep" />
                <p className="mt-3 text-[0.7rem] uppercase tracking-[0.2em] text-slate-soft">
                  Email us
                </p>
                <a href={`mailto:${SITE.email}`} className="mt-1 block text-sm text-foreground hover:text-mauve-deep">
                  {SITE.email}
                </a>
                <a href={`mailto:${SITE.altEmail}`} className="text-sm text-foreground hover:text-mauve-deep">
                  {SITE.altEmail}
                </a>
              </div>
              <div className="glass-soft rounded-2xl p-5">
                <Clock className="h-5 w-5 text-mauve-deep" />
                <p className="mt-3 text-[0.7rem] uppercase tracking-[0.2em] text-slate-soft">
                  Office hours
                </p>
                <p className="mt-1 text-sm text-foreground">{SITE.hours}</p>
                <p className="text-[0.75rem] text-slate-mid">{SITE.hotlineNote}</p>
              </div>
            </Reveal>
          </div>

          {/* right: form */}
          <Reveal delay={0.15}>
            <div className="glass rounded-[2rem] p-6 sm:p-8">
              {submitted ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
                    <Check className="h-8 w-8 text-emerald-600" />
                  </span>
                  <h3 className="mt-6 font-display text-3xl text-foreground">
                    Your message is in calm hands.
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-mid">
                    Thank you for reaching out — it has been saved to our workspace and a senior
                    engineer will reply within one business day.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Send another message
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4" noValidate>
                  <h3 className="font-display text-2xl text-foreground">Request a callback</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="name">Your name *</Label>
                      <Input
                        id="name"
                        value={form.name}
                        onChange={(e) => set("name")(e.target.value)}
                        placeholder="Aarav Mehta"
                        className="rounded-xl border-white/70 bg-white/60"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="email">Email address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => set("email")(e.target.value)}
                        placeholder="you@company.com"
                        className="rounded-xl border-white/70 bg-white/60"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        value={form.phone}
                        onChange={(e) => set("phone")(e.target.value)}
                        placeholder="+91 98xxx xxxxx"
                        className="rounded-xl border-white/70 bg-white/60"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="company">Company / organisation</Label>
                      <Input
                        id="company"
                        value={form.company}
                        onChange={(e) => set("company")(e.target.value)}
                        placeholder="Acme Pvt Ltd"
                        className="rounded-xl border-white/70 bg-white/60"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Service of interest</Label>
                    <Select value={form.service} onValueChange={set("service")}>
                      <SelectTrigger className="w-full rounded-xl border-white/70 bg-white/60">
                        <SelectValue placeholder="Choose a service" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl">
                        {SERVICES.map((s) => (
                          <SelectItem key={s.slug} value={s.title}>
                            {s.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="message">Describe your message *</Label>
                    <Textarea
                      id="message"
                      value={form.message}
                      onChange={(e) => set("message")(e.target.value)}
                      rows={4}
                      placeholder="Tell us about your current setup, what worries you, and what you'd like to achieve…"
                      className="resize-none rounded-xl border-white/70 bg-white/60"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-sheen inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground transition-all hover:shadow-[0_18px_40px_-14px_rgba(27,28,34,0.65)] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Submit message
                        <ArrowUpRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                  <p className="text-center text-[0.72rem] text-slate-soft">
                    Your details stay private — used only to respond to this enquiry.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
