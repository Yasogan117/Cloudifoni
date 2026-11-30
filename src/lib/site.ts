export const SITE = {
  name: "Cloudifoni",
  tagline: "Calm skies for your cloud",
  email: "info@cloudifoni.com",
  phone: "+91 7904001969",
  altPhone: "+91 9042962544",
  address: "Level 4, Orion Tech Park, HSR Layout, Bengaluru 560102",
  hours: "Mon – Sat: 9:00 AM – 9:00 PM",
  hotlineNote: "Recovery hotline is live 24/7 for incident customers",
};

export const SERVICES = [
  {
    slug: "ai-disaster-recovery",
    title: "AI Disaster Recovery",
    icon: "BrainCircuit",
    description:
      "Sentinel, our AI recovery engine, watches your stack 24/7 and executes self-healing runbooks the moment something breaks — in minutes, not hours.",
  },
  {
    slug: "cloud-backup",
    title: "Cloud Backup & Archival",
    icon: "DatabaseBackup",
    description:
      "Encrypted, immutable backups across multiple regions with continuous data protection and one-click point-in-time restores.",
  },
  {
    slug: "cloud-migration",
    title: "Cloud Migration",
    icon: "CloudCog",
    description:
      "Move legacy workloads to AWS, Azure or GCP with zero-downtime cutovers, dependency mapping and rollback safety nets.",
  },
  {
    slug: "managed-hosting",
    title: "Managed Cloud Hosting",
    icon: "Server",
    description:
      "Fully managed, autoscaling infrastructure with 99.99% uptime SLA, patching, monitoring and cost optimisation built in.",
  },
  {
    slug: "devops-automation",
    title: "DevOps & Automation",
    icon: "Workflow",
    description:
      "CI/CD pipelines, Infrastructure as Code and observability that let your team ship daily without losing sleep.",
  },
  {
    slug: "cloud-security",
    title: "Cloud Security & Compliance",
    icon: "ShieldCheck",
    description:
      "IAM hardening, encryption, audits and compliance readiness for ISO 27001, HIPAA and RBI guidelines.",
  },
  {
    slug: "erp-implementation",
    title: "ERP Implementation & Integration",
    icon: "Boxes",
    description:
      "Unified ERP platforms that connect finance, inventory, HR and supply chain on one system — implemented, integrated with your stack and adopted by your team.",
  },
  {
    slug: "crm-solutions",
    title: "CRM Solutions & Automation",
    icon: "UsersRound",
    description:
      "Custom CRM systems with lead capture, pipelines and automated follow-ups that give sales, marketing and support one source of truth about every customer.",
  },
  {
    slug: "web-development",
    title: "Website Design & Development",
    icon: "Code2",
    description:
      "Fast, responsive, SEO-friendly business, eCommerce and custom web applications engineered to convert visitors into customers.",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing & SEO",
    icon: "TrendingUp",
    description:
      "Data-driven SEO, Google Ads and Meta Ads campaigns that generate qualified leads and measurable ROI.",
  },
  {
    slug: "branding-uiux",
    title: "Branding & UI/UX Design",
    icon: "PenTool",
    description:
      "Memorable brand identities, product interfaces and design systems that make your business feel inevitable.",
  },
  {
    slug: "video-photo-editing",
    title: "Video & Photo Editing",
    icon: "Clapperboard",
    description:
      "Scroll-stopping reels, product videos, YouTube edits and photo retouching — with colour grading, motion graphics and same-week delivery.",
  },
  {
    slug: "final-year-projects",
    title: "Final Year Student Projects",
    icon: "GraduationCap",
    description:
      "Complete academic project development for BE, B.Tech, Diploma, BCA and MCA students — working code, documentation, PPT, demo video and viva support.",
  },
] as const;

export type Service = (typeof SERVICES)[number];
