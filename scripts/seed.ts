/**
 * Seeds the Cloudifoni database with sample recovery events so the
 * live feed and admin console have realistic data on first visit.
 */
import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import type { Contract } from "../src/prisma/contract.js";
import contractJson from "../src/prisma/contract.json" with { type: "json" };

const db = postgres({
  contract: contractFromJson<Contract>(contractJson),
  url: process.env["DATABASE_URL"]!,
});
const orm = db.orm.public;

const EVENTS: Array<{
  scenario: string;
  severity: string;
  summary: string;
  rtoMinutes: number;
  rpoMinutes: number;
  hoursAgo: number;
  steps: Array<{ title: string; detail: string; durationMinutes: number }>;
}> = [
  {
    scenario: "Primary cloud region outage in ap-south-1 taking production offline",
    severity: "critical",
    summary:
      "Cloud region unavailable — fail traffic over to the standby region using warm infrastructure and replicated data.",
    rtoMinutes: 9,
    rpoMinutes: 1,
    hoursAgo: 5,
    steps: [
      { title: "Confirm region health", detail: "Cross-check provider status, synthetic probes and error budgets to declare a regional incident officially.", durationMinutes: 2 },
      { title: "Promote standby database", detail: "Promote the cross-region read replica to primary and verify replication lag is within RPO.", durationMinutes: 3 },
      { title: "Switch traffic at the edge", detail: "Update Route 53 weighted routing to the warm standby stack with reduced TTL for fast rollback.", durationMinutes: 2 },
      { title: "Warm caches and verify", detail: "Prime CDN and application caches, run transactional smoke tests against the standby endpoint.", durationMinutes: 2 },
    ],
  },
  {
    scenario: "Ransomware attack encrypting production volumes and databases",
    severity: "critical",
    summary:
      "Suspected ransomware detected — isolate the blast radius, preserve forensic evidence and restore from immutable backups.",
    rtoMinutes: 46,
    rpoMinutes: 5,
    hoursAgo: 21,
    steps: [
      { title: "Isolate affected systems", detail: "Detach compromised volumes and cut VPC peering so encryption cannot spread to peer networks.", durationMinutes: 8 },
      { title: "Freeze and preserve evidence", detail: "Snapshot infected disks to a forensic account and protect immutable backup copies.", durationMinutes: 6 },
      { title: "Rotate all credentials", detail: "Force rotation of IAM keys, database passwords and OAuth secrets; invalidate active sessions.", durationMinutes: 10 },
      { title: "Restore from immutable backups", detail: "Spin clean infrastructure from IaC templates and restore the latest pre-incident snapshot.", durationMinutes: 18 },
      { title: "Verify and re-open traffic", detail: "Run integrity checks and smoke tests before switching DNS back, re-enabling traffic gradually.", durationMinutes: 4 },
    ],
  },
  {
    scenario: "PostgreSQL database corruption discovered after a failed migration",
    severity: "high",
    summary:
      "Database corruption detected — restore the nearest healthy point-in-time snapshot into an isolated environment first.",
    rtoMinutes: 38,
    rpoMinutes: 10,
    hoursAgo: 52,
    steps: [
      { title: "Quarantine the database", detail: "Set the application pool to read-only to stop corruption spreading and protect healthy data.", durationMinutes: 5 },
      { title: "Identify last healthy snapshot", detail: "Use backup catalogue and integrity checksums to find the most recent clean snapshot.", durationMinutes: 6 },
      { title: "Restore to isolated instance", detail: "Restore into staging — never in place — and run row counts plus constraint validation.", durationMinutes: 15 },
      { title: "Reconcile transactional delta", detail: "Replay WAL archives to recover data between snapshot time and the incident.", durationMinutes: 8 },
      { title: "Cutover and monitor", detail: "Repoint the connection string, re-enable writes, watch replication dashboards for 30 minutes.", durationMinutes: 4 },
    ],
  },
  {
    scenario: "Accidental deletion of a production storage bucket by a deploy script",
    severity: "high",
    summary:
      "Accidental deletion or misconfiguration — recover affected resources from versioned storage and Terraform state.",
    rtoMinutes: 24,
    rpoMinutes: 15,
    hoursAgo: 78,
    steps: [
      { title: "Stop the bleeding", detail: "Lock the deploy pipeline or console session that caused the deletion to prevent further loss.", durationMinutes: 4 },
      { title: "Assess the damage", detail: "Diff live infrastructure against Terraform state and backup inventory.", durationMinutes: 5 },
      { title: "Restore versioned objects", detail: "Recover deleted objects from version history or soft-delete retention; rebuild gaps from IaC.", durationMinutes: 9 },
      { title: "Reconcile and test", detail: "Re-run Terraform plan to reach desired state, execute integration tests before reopening traffic.", durationMinutes: 6 },
    ],
  },
  {
    scenario: "Volumetric DDoS attack flooding the checkout endpoint",
    severity: "high",
    summary:
      "Volumetric DDoS flood — absorb at the edge, rate-limit origin traffic and shield the origin IP.",
    rtoMinutes: 12,
    rpoMinutes: 0,
    hoursAgo: 100,
    steps: [
      { title: "Enable shield mode", detail: "Switch on provider DDoS protection to absorb the flood at the edge.", durationMinutes: 3 },
      { title: "Tighten WAF rules", detail: "Deploy emergency rate-limiting and geo/ASN filters for observed malicious patterns.", durationMinutes: 4 },
      { title: "Shield the origin", detail: "Restrict origin firewall to CDN and health-check IP ranges only.", durationMinutes: 3 },
      { title: "Monitor and tune", detail: "Watch origin load and false-positive rates while keeping legitimate customers flowing.", durationMinutes: 2 },
    ],
  },
  {
    scenario: "Kubernetes control plane certificate expiry crashed worker nodes",
    severity: "medium",
    summary:
      "Expired control-plane certificates rotated and worker nodes gracefully rejoined the cluster.",
    rtoMinutes: 27,
    rpoMinutes: 0,
    hoursAgo: 126,
    steps: [
      { title: "Rotate control-plane certs", detail: "Renew kubelet and API server certificates with the cluster CA, then restart control plane pods.", durationMinutes: 12 },
      { title: "Drain and rejoin workers", detail: "Cordon affected nodes, reissue bootstrap tokens and rejoin workers one at a time.", durationMinutes: 9 },
      { title: "Validate workloads", detail: "Check pod scheduling, readiness probes and service discovery across all namespaces.", durationMinutes: 6 },
    ],
  },
];

async function main() {
  const { total: existing } = await orm.RecoveryEvent.aggregate((a) => ({
    total: a.count(),
  }));
  if (existing > 0) {
    console.log(`Recovery events already present (${existing}) — skipping seed.`);
    return;
  }
  const now = Date.now();
  for (const e of EVENTS) {
    await orm.RecoveryEvent.create({
      scenario: e.scenario,
      severity: e.severity,
      summary: e.summary,
      plan: JSON.stringify(e.steps),
      rtoMinutes: e.rtoMinutes,
      rpoMinutes: e.rpoMinutes,
      createdAt: new Date(now - e.hoursAgo * 3600 * 1000),
    });
  }
  console.log(`Seeded ${EVENTS.length} recovery events.`);
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
