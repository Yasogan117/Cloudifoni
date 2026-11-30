"use client";

import { useCallback, useEffect, useState } from "react";
import { formatDistanceToNowStrict } from "date-fns";
import {
  CalendarClock,
  Inbox,
  Loader2,
  Lock,
  Mail,
  Radar,
  Unlock,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useSiteStore } from "@/lib/store";

type Enquiry = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  service: string | null;
  message: string;
  createdAt: string;
};

type Subscriber = { id: string; email: string; createdAt: string };

type RecoveryLog = {
  id: string;
  scenario: string;
  severity: string;
  rtoMinutes: number;
  rpoMinutes: number;
  createdAt: string;
};

type AdminData = {
  enquiries: Enquiry[];
  subscribers: Subscriber[];
  events: RecoveryLog[];
  counts: { enquiries: number; subscribers: number; events: number };
};

const SEVERITY_DOT: Record<string, string> = {
  critical: "bg-red-400",
  high: "bg-amber-300",
  medium: "bg-mauve",
};

export function AdminSheet() {
  const open = useSiteStore((s) => s.adminOpen);
  const setOpen = useSiteStore((s) => s.setAdminOpen);
  const [key, setKey] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<AdminData | null>(null);

  const load = useCallback(async (accessKey: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/data", { headers: { "x-admin-key": accessKey } });
      const json: { ok: boolean; error?: string } & AdminData = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Invalid access key");
      setData(json);
      setUnlocked(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load data");
      setUnlocked(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!open) {
      setUnlocked(false);
      setKey("");
      setError(null);
      setData(null);
    }
  }, [open]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="w-full bg-[#f6f5f6] sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2 font-display text-2xl">
            <Lock className="h-4.5 w-4.5 text-mauve-deep" />
            Cloudifoni Admin
          </SheetTitle>
          <SheetDescription>
            Enquiries, recovery logs and subscribers — straight from the database.
          </SheetDescription>
        </SheetHeader>

        {!unlocked ? (
          <div className="mt-2 px-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                load(key.trim());
              }}
              className="glass rounded-3xl p-6"
            >
              <p className="text-sm text-slate-mid">Enter the admin access key to continue.</p>
              <Input
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder="Access key"
                type="password"
                className="mt-4 rounded-xl"
                aria-label="Admin access key"
              />
              {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
              <button
                type="submit"
                disabled={loading || key.trim().length === 0}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground disabled:opacity-50"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Unlock className="h-4 w-4" />}
                Unlock console
              </button>
              <p className="mt-4 rounded-xl bg-white/50 px-3.5 py-2.5 text-center text-[0.75rem] text-slate-mid">
                Demo access key: <span className="console-mono font-semibold text-foreground">cloudifoni2026</span>
              </p>
            </form>
          </div>
        ) : (
          <div className="mt-2 px-4">
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Inbox, label: "Enquiries", value: data?.counts.enquiries ?? 0 },
                { icon: Radar, label: "Recovery logs", value: data?.counts.events ?? 0 },
                { icon: Mail, label: "Subscribers", value: data?.counts.subscribers ?? 0 },
              ].map((s) => (
                <div key={s.label} className="glass-soft rounded-2xl p-4 text-center">
                  <s.icon className="mx-auto h-4 w-4 text-mauve-deep" />
                  <p className="mt-2 font-display text-2xl text-foreground">{s.value}</p>
                  <p className="text-[0.68rem] uppercase tracking-wider text-slate-soft">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            <Tabs defaultValue="enquiries" className="mt-5">
              <TabsList className="w-full rounded-full bg-white/60">
                <TabsTrigger value="enquiries" className="flex-1 rounded-full text-xs">
                  Enquiries
                </TabsTrigger>
                <TabsTrigger value="logs" className="flex-1 rounded-full text-xs">
                  Recovery logs
                </TabsTrigger>
                <TabsTrigger value="subs" className="flex-1 rounded-full text-xs">
                  Subscribers
                </TabsTrigger>
              </TabsList>

              <TabsContent value="enquiries" className="mt-4">
                <div className="max-h-[52vh] space-y-3 overflow-y-auto pr-1">
                  {data && data.enquiries.length === 0 && (
                    <p className="py-10 text-center text-sm text-slate-soft">
                      No enquiries yet — submit the contact form on the page to see it here.
                    </p>
                  )}
                  {data?.enquiries.map((en) => (
                    <div key={en.id} className="glass-soft rounded-2xl p-4">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-foreground">{en.name}</p>
                        <span className="inline-flex items-center gap-1 text-[0.68rem] text-slate-soft">
                          <CalendarClock className="h-3 w-3" />
                          {formatDistanceToNowStrict(new Date(en.createdAt), { addSuffix: true })}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[0.78rem] text-slate-mid">{en.email}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {en.service && (
                          <span className="rounded-full bg-mauve/15 px-2.5 py-0.5 text-[0.68rem] font-medium text-mauve-deep">
                            {en.service}
                          </span>
                        )}
                        {en.company && (
                          <span className="rounded-full bg-white/70 px-2.5 py-0.5 text-[0.68rem] text-slate-mid">
                            {en.company}
                          </span>
                        )}
                      </div>
                      <p className="mt-2.5 text-[0.8rem] leading-relaxed text-slate-mid">
                        {en.message}
                      </p>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="logs" className="mt-4">
                <div className="max-h-[52vh] space-y-2.5 overflow-y-auto pr-1">
                  {data && data.events.length === 0 && (
                    <p className="py-10 text-center text-sm text-slate-soft">
                      No recovery runs yet — try the Sentinel console on the page.
                    </p>
                  )}
                  {data?.events.map((ev) => (
                    <div
                      key={ev.id}
                      className="glass-soft flex items-center justify-between gap-3 rounded-2xl px-4 py-3"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={cn("h-2 w-2 shrink-0 rounded-full", SEVERITY_DOT[ev.severity] ?? "bg-mauve")}
                        />
                        <p className="truncate text-[0.82rem] text-foreground">{ev.scenario}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2.5 text-[0.68rem] text-slate-soft">
                        <span className="console-mono">
                          RTO {ev.rtoMinutes}m · RPO {ev.rpoMinutes}m
                        </span>
                        <span>
                          {formatDistanceToNowStrict(new Date(ev.createdAt), { addSuffix: true })}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="subs" className="mt-4">
                <div className="max-h-[52vh] space-y-2.5 overflow-y-auto pr-1">
                  {data && data.subscribers.length === 0 && (
                    <p className="py-10 text-center text-sm text-slate-soft">
                      No subscribers yet — use the newsletter form in the footer.
                    </p>
                  )}
                  {data?.subscribers.map((sub) => (
                    <div
                      key={sub.id}
                      className="glass-soft flex items-center justify-between gap-3 rounded-2xl px-4 py-3"
                    >
                      <p className="truncate text-[0.82rem] text-foreground">{sub.email}</p>
                      <span className="shrink-0 text-[0.68rem] text-slate-soft">
                        {formatDistanceToNowStrict(new Date(sub.createdAt), { addSuffix: true })}
                      </span>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
