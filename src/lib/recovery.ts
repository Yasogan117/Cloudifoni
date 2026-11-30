export type RecoveryStep = {
  title: string;
  detail: string;
  durationMinutes: number;
};

export type RecoveryPlan = {
  severity: "critical" | "high" | "medium";
  summary: string;
  rtoMinutes: number;
  rpoMinutes: number;
  steps: RecoveryStep[];
};

export const PLAN_SYSTEM_PROMPT = `You are Cloudifoni Sentinel, an AI cloud disaster-recovery planner for a company that runs cloud infrastructure (AWS/Azure/GCP, databases, Kubernetes, websites).
Given a failure scenario, respond with ONLY valid JSON (no markdown, no code fences, no commentary) matching exactly this shape:
{"severity":"critical|high|medium","summary":"one sentence, max 160 chars","rtoMinutes":<number>,"rpoMinutes":<number>,"steps":[{"title":"short imperative step","detail":"1-2 concrete sentences naming real tools/services (snapshots, DNS failover, IAM lockdown, restore, verification, post-mortem)","durationMinutes":<number>}]}
Rules: 5 to 6 steps. Sum of durationMinutes should roughly equal rtoMinutes. Be calm, specific and operationally real. Severity: critical only for data loss / full outage / security breach.`;

function coercePlan(data: unknown, scenario: string): RecoveryPlan | null {
  if (!data || typeof data !== "object") return null;
  const d = data as Record<string, unknown>;
  const severity =
    d.severity === "critical" || d.severity === "high" || d.severity === "medium"
      ? d.severity
      : "high";
  const rtoMinutes = Math.max(1, Math.round(Number(d.rtoMinutes) || 0));
  const rpoMinutes = Math.max(0, Math.round(Number(d.rpoMinutes) || 0));
  const summary =
    typeof d.summary === "string" && d.summary.trim().length > 0
      ? d.summary.trim().slice(0, 200)
      : `AI recovery runbook composed for: ${scenario.slice(0, 120)}`;
  if (!Array.isArray(d.steps) || d.steps.length === 0) return null;
  const steps: RecoveryStep[] = [];
  for (const raw of d.steps.slice(0, 7)) {
    if (!raw || typeof raw !== "object") continue;
    const s = raw as Record<string, unknown>;
    const title = typeof s.title === "string" ? s.title.trim() : "";
    const detail = typeof s.detail === "string" ? s.detail.trim() : "";
    if (!title || !detail) continue;
    steps.push({
      title: title.slice(0, 120),
      detail: detail.slice(0, 400),
      durationMinutes: Math.max(1, Math.round(Number(s.durationMinutes) || 5)),
    });
  }
  if (steps.length < 3) return null;
  return {
    severity,
    summary,
    rtoMinutes: rtoMinutes > 0 ? rtoMinutes : steps.reduce((a, s) => a + s.durationMinutes, 0),
    rpoMinutes,
    steps,
  };
}

export function parsePlan(raw: string, scenario: string): RecoveryPlan | null {
  try {
    let text = raw.trim();
    const fence = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fence) text = fence[1].trim();
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    if (start === -1 || end === -1 || end <= start) return null;
    const parsed: unknown = JSON.parse(text.slice(start, end + 1));
    return coercePlan(parsed, scenario);
  } catch {
    return null;
  }
}

type Template = {
  keywords: RegExp;
  severity: RecoveryPlan["severity"];
  summary: string;
  rtoMinutes: number;
  rpoMinutes: number;
  steps: RecoveryStep[];
};

const TEMPLATES: Template[] = [
  {
    keywords: /ransomware|encrypt|malware|breach|attack.*data/i,
    severity: "critical",
    summary:
      "Suspected ransomware detected — isolate the blast radius, preserve forensic evidence and restore from immutable backups.",
    rtoMinutes: 46,
    rpoMinutes: 5,
    steps: [
      {
        title: "Isolate affected systems",
        detail:
          "Detach compromised volumes and cut VPC peering so encryption cannot spread to peer networks. Suspend IAM keys flagged in CloudTrail.",
        durationMinutes: 8,
      },
      {
        title: "Freeze and preserve evidence",
        detail:
          "Snapshot infected disks to a forensic account. Disable backup deletion and object versioning suspension to protect immutable copies.",
        durationMinutes: 6,
      },
      {
        title: "Rotate all credentials",
        detail:
          "Force rotation of IAM keys, database passwords and OAuth secrets. Invalidate active sessions and issue short-lived tokens only.",
        durationMinutes: 10,
      },
      {
        title: "Restore from immutable backups",
        detail:
          "Spin clean infrastructure from IaC templates and restore the latest pre-incident snapshot verified malware-free by hash comparison.",
        durationMinutes: 18,
      },
      {
        title: "Verify and re-open traffic",
        detail:
          "Run integrity checks, smoke tests and endpoint scanning before switching DNS back. Re-enable traffic gradually with health gates.",
        durationMinutes: 4,
      },
    ],
  },
  {
    keywords: /region|outage|data ?center|availability ?zone|ap-south|us-east/i,
    severity: "critical",
    summary:
      "Cloud region unavailable — fail traffic over to the standby region using warm infrastructure and replicated data.",
    rtoMinutes: 9,
    rpoMinutes: 1,
    steps: [
      {
        title: "Confirm region health",
        detail:
          "Cross-check provider status, synthetic probes and error budgets to declare a regional incident officially.",
        durationMinutes: 2,
      },
      {
        title: "Promote standby database",
        detail:
          "Promote the cross-region read replica to primary in the standby region and verify replication lag is within RPO.",
        durationMinutes: 3,
      },
      {
        title: "Switch traffic at the edge",
        detail:
          "Update Route 53 / global load balancer weighted routing to the warm standby stack with reduced TTL for fast rollback.",
        durationMinutes: 2,
      },
      {
        title: "Warm caches and verify",
        detail:
          "Prime CDN and application caches, run transactional smoke tests against the standby endpoint, monitor error rates.",
        durationMinutes: 2,
      },
    ],
  },
  {
    keywords: /database|postgres|mysql|mongo|corrupt|table|record/i,
    severity: "high",
    summary:
      "Database corruption detected — restore the nearest healthy point-in-time snapshot into an isolated environment first.",
    rtoMinutes: 38,
    rpoMinutes: 10,
    steps: [
      {
        title: "Quarantine the database",
        detail:
          "Set the application pool to read-only or maintenance mode to stop corruption spreading and protect remaining healthy data.",
        durationMinutes: 5,
      },
      {
        title: "Identify last healthy snapshot",
        detail:
          "Use backup catalogue and integrity checksums to find the most recent snapshot before the corruption window.",
        durationMinutes: 6,
      },
      {
        title: "Restore to isolated instance",
        detail:
          "Restore the snapshot into a staging instance — never in place — and run row counts plus constraint validation.",
        durationMinutes: 15,
      },
      {
        title: "Reconcile transactional delta",
        detail:
          "Replay transaction logs / WAL archives to recover data between snapshot time and the incident, minimising RPO loss.",
        durationMinutes: 8,
      },
      {
        title: "Cutover and monitor",
        detail:
          "Repoint the application connection string, re-enable writes, and watch replication and error dashboards for 30 minutes.",
        durationMinutes: 4,
      },
    ],
  },
  {
    keywords: /delet|accident|human error|misconfig|dropped|rm -rf/i,
    severity: "high",
    summary:
      "Accidental deletion or misconfiguration — recover affected resources from versioned storage and Terraform state.",
    rtoMinutes: 24,
    rpoMinutes: 15,
    steps: [
      {
        title: "Stop the bleeding",
        detail:
          "Revoke the change source: lock the deploy pipeline or console session that caused the deletion to prevent further loss.",
        durationMinutes: 4,
      },
      {
        title: "Assess the damage",
        detail:
          "Diff live infrastructure against Terraform state and backup inventory to list exactly what disappeared.",
        durationMinutes: 5,
      },
      {
        title: "Restore versioned objects",
        detail:
          "Recover deleted S3/blob objects from version history or soft-delete retention; rebuild anything missing from IaC.",
        durationMinutes: 9,
      },
      {
        title: "Reconcile and test",
        detail:
          "Re-run Terraform plan to reach the desired state, then execute integration tests before reopening traffic.",
        durationMinutes: 6,
      },
    ],
  },
  {
    keywords: /ddos|flood|traffic spike|volumetric/i,
    severity: "high",
    summary:
      "Volumetric DDoS flood — absorb at the edge, rate-limit origin traffic and shield the origin IP.",
    rtoMinutes: 12,
    rpoMinutes: 0,
    steps: [
      {
        title: "Enable shield mode",
        detail:
          "Switch on provider DDoS protection (AWS Shield Advanced / Cloudflare under-attack mode) to absorb the flood at the edge.",
        durationMinutes: 3,
      },
      {
        title: "Tighten WAF rules",
        detail:
          "Deploy emergency rate-limiting and geo/ASN filters for the malicious patterns observed in edge logs.",
        durationMinutes: 4,
      },
      {
        title: "Shield the origin",
        detail:
          "Restrict origin firewall to CDN and health-check IP ranges only so attackers cannot bypass the edge.",
        durationMinutes: 3,
      },
      {
        title: "Monitor and tune",
        detail:
          "Watch origin load, false-positive rates and latency; adjust rules while keeping legitimate customers flowing.",
        durationMinutes: 2,
      },
    ],
  },
];

const GENERIC: Template = {
  keywords: /.*/,
  severity: "high",
  summary:
    "Service degradation detected — Sentinel has composed a phased recovery runbook restoring from verified snapshots.",
  rtoMinutes: 30,
  rpoMinutes: 10,
  steps: [
    {
      title: "Triage and declare incident",
      detail:
        "Correlate alerts, error rates and dependency health to scope the blast radius and open the incident channel.",
      durationMinutes: 5,
    },
    {
      title: "Stabilise user-facing traffic",
      detail:
        "Enable maintenance responses or graceful degradation so customers see a calm status page instead of errors.",
      durationMinutes: 4,
    },
    {
      title: "Restore from verified snapshots",
      detail:
        "Provision clean infrastructure from IaC and restore the latest integrity-checked snapshot for affected services.",
      durationMinutes: 12,
    },
    {
      title: "Validate end-to-end",
      detail:
        "Run smoke tests, data integrity checks and synthetic journeys before switching production traffic back.",
      durationMinutes: 5,
    },
    {
      title: "Close out with a post-mortem",
      detail:
        "Publish a blameless timeline, file preventive actions and schedule a recovery drill to validate the fix.",
      durationMinutes: 4,
    },
  ],
};

export function buildFallbackPlan(scenario: string): RecoveryPlan {
  const t = TEMPLATES.find((tpl) => tpl.keywords.test(scenario)) ?? GENERIC;
  return {
    severity: t.severity,
    summary: t.summary,
    rtoMinutes: t.rtoMinutes,
    rpoMinutes: t.rpoMinutes,
    steps: t.steps,
  };
}
