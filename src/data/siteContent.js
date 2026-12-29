import {
  Activity,
  GitBranch,
  ShieldCheck,
  Cloud,
  Network,
  Database,
} from "lucide-react";

export const proofStats = [
  {
    value: "AWS → GCP",
    label: "Platform migration",
    detail: "ECS Fargate to GKE",
  },
  {
    value: "~44%",
    label: "GCP spend reduced (2026)",
    detail: "Compute, AI & lifecycle policies",
  },
  {
    value: "~88%",
    label: "Messaging cost reduced",
    detail: "Confluent to GCP MSAK",
  },
  {
    value: "40%",
    label: "Fewer manual deploy steps",
    detail: "GitOps + KSOPS flow",
  },
  {
    value: "50-60%",
    label: "AWS spend reduced (2025)",
    detail: "Spot + RDS tuning",
  },
  {
    value: "9M+",
    label: "MAU infrastructure exposure",
    detail: "ASTRA / OLX Indonesia",
  },
  {
    value: "99.99%",
    label: "Chat-infra uptime",
    detail: "10k+ MAU (XMPP/OpenAI)",
  },
];

export const operatingSignals = [
  {
    icon: Cloud,
    title: "Cloud migrations",
    text: "AWS to GCP migration work across compute, IAM, networking, gateway policy and runtime delivery.",
  },
  {
    icon: GitBranch,
    title: "GitOps delivery",
    text: "Argo CD and encrypted secrets (SOPS/KSOPS), so releases need fewer manual steps.",
  },
  {
    icon: Activity,
    title: "Reliability & AI Ops",
    text: "Datadog and Langfuse for LLM observability and 99.99% uptime for the chat infrastructure (10k+ MAU).",
  },
  {
    icon: ShieldCheck,
    title: "Secure cloud boundaries",
    text: "Establishing ISO 27001 technical readiness and SOC2/GDPR-aligned controls through RBAC, network isolation and least-privilege defaults.",
  },
];

export const caseStudies = [
  {
    number: "01",
    type: "Migration",
    title: "AWS to GCP cloud migration",
    summary:
      "Led Wyzard's AWS-to-GCP migration path from ECS Fargate toward GKE, including an ARM (Graviton) to x86 dependency shift, mapping compute, identity, networking, gateway policy, GitOps delivery and service exposure into a cleaner Kubernetes runtime.",
    points: [
      "ECS Fargate to GKE",
      "Workload Identity mapping",
      "Gateway API + HTTPRoutes",
      "Cloud Armor edge policy",
    ],
    icon: Network,
  },
  {
    number: "02",
    type: "Delivery",
    title: "GitOps delivery and secrets flow",
    summary:
      "Built a repeatable delivery model with Argo CD App of Apps and SOPS/KSOPS so releases could move through encrypted configuration, drift visibility and less manual deployment work.",
    points: [
      "Argo CD App of Apps",
      "SOPS / KSOPS decryption",
      "Kustomize overlays",
      "40% fewer manual deploy steps",
    ],
    icon: GitBranch,
  },
  {
    number: "03",
    type: "Operations",
    title: "Observability, cost and data operations",
    summary:
      "Worked across telemetry, cost and data operations: New Relic to Datadog/Grafana/Loki migrations, Confluent to GCP MSAK messaging cutovers (~88% cost cut), GCP compute/AI right-sizing with GCS and image retention policies (~44% GCP spend cut), MongoDB Atlas to GKE self-managed migration (Community Operator + mongot search), AWS Spot and RDS tuning and operational stores such as ClickHouse, DynamoDB and Neo4j.",
    points: [
      "GCP FinOps & Policies (~44% savings)",
      "Confluent to GCP MSAK (~88% savings)",
      "Datadog / Langfuse / Grafana / Loki",
      "MongoDB self-host (GKE Operator + mongot)",
      "Spot strategy + RDS tuning",
    ],
    icon: Database,
  },
];

export const labProjects = [
  {
    title: "AWS to GCP Migration Playbook",
    status: "Documentation system",
    href: "https://github.com/okpranavbansal/aws-to-gcp-migration-playbook",
    text: "A practical guide for ECS to GKE workload movement, IAM to Workload Identity mapping and VPC/network rebuild decisions.",
  },
  {
    title: "Kubernetes Cost Optimizer",
    status: "FinOps & Spot Terraform",
    href: "https://github.com/okpranavbansal/k8s-cost-optimizer",
    text: "Terraform modules and automation scripts for ECS Fargate Spot (50/50) capacity providers, right-sizing and lifecycle cleanup (50-60% AWS spend reduction).",
  },
  {
    title: "GKE Observability Stack",
    status: "Reference telemetry stack",
    href: "https://github.com/okpranavbansal/gke-observability-stack",
    text: "Production-shaped Prometheus, Grafana, Loki and Tempo stack on GKE using Workload Identity and Kustomize.",
  },
  {
    title: "SRE Production Runbooks",
    status: "Incident response library",
    href: "https://github.com/okpranavbansal/sre-runbooks",
    text: "Battle-tested runbooks, SLO alert templates and on-call checklists for Kubernetes, Cloud DNS and Kafka cutovers.",
  },
  {
    title: "Real-time Analytics Hackathon",
    status: "Runner Up, 2025",
    href: "https://github.com/okpranavbansal/kafka-realtime-analytics",
    text: "Built a Kafka, Apache Pinot and Superset analytics platform under hackathon constraints.",
  },
  {
    title: "Gram Terminal Text Editor",
    status: "Systems C (POSIX termios)",
    href: "https://github.com/okpranavbansal/gram-text-editor",
    text: "Vim-style terminal text editor built from scratch in C with raw escape-sequence terminal I/O and incremental search.",
  },
  {
    title: "Gemma 4 Serverless GPU Inference",
    status: "Serverless AI inference",
    text: "Deployed google/gemma-4-E4B-it on Cloud Run with NVIDIA L4 GPUs, a Run:ai GCS streamer and vLLM FP8 quantization.",
  },
];

export const faq = [
  {
    q: "What kind of roles is Pranav targeting?",
    a: "SRE, Platform Engineering, AI Platform Engineer, Cloud Infrastructure and leadership-facing platform ownership roles.",
  },
  {
    q: "What is the strongest proof signal?",
    a: "Top verified metrics include ~88% messaging-cost reduction (Confluent to GCP MSAK), ~44% monthly GCP spend reduction, 99.99% chat-infra uptime (10k+ MAU), and a zero-downtime AWS to GCP cutover at Wyzard.",
  },
  {
    q: "What stack is interview-ready?",
    a: "Kubernetes, GKE, Cloud Run, AWS, GCP, Terraform, Argo CD, SOPS, Datadog, Langfuse, MSAK/Kafka, MongoDB (GKE Operator + mongot), Vertex AI, OpenAI APIs, Python and Bash.",
  },
  {
    q: "What makes the profile different from generic DevOps?",
    a: "Deep production ownership in SRE and AI platform operations alongside systems fundamentals — spanning Wyzard.ai's AI platform and prior ASTRA (OLX Indonesia, 9M+ MAU) observability support at Roundcircle.",
  },
];

export const navItems = [
  ["Proof", "#proof"],
  ["Case Studies", "#case-studies"],
  ["Stack", "#stack"],
  ["Experience", "#experience"],
  ["Curiosity", "#lab"],
  ["Education", "#education"],
  ["Contact", "#contact"],
];

export const bootLogLines = [
  "Initializing platform...",
  "Loading modules: kubernetes, terraform, argocd",
  "kubectl get engineer pranav -n sre",
  "Status: Running · 1/1 Ready",
  "Rendering profile...",
];

export const certificationShowcase = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    type: "Cloud foundation",
    proof: "Credential details listed on LinkedIn or available on request.",
    href: "https://www.linkedin.com/in/okpranavbansal/details/certifications/",
  },
  {
    title: "Datadog Fundamentals",
    issuer: "Datadog",
    type: "Observability foundation",
    proof: "Credential details listed on LinkedIn or available on request.",
    href: "https://www.linkedin.com/in/okpranavbansal/details/certifications/",
  },
  {
    title: "Kubernetes for Beginners",
    issuer: "IBM Full Stack / CKA In Progress",
    type: "Container orchestration foundation",
    proof: "Covered via IBM Full Stack Developer certificate (Coursera N6RXJC2C69T8); CKA certification target late Jan / Feb 2027.",
    href: "https://www.linkedin.com/in/okpranavbansal/details/certifications/",
  },
];

export const migrationsData = [
  {
    id: "aws-gcp",
    title: "AWS to GCP",
    subtitle: "ECS Fargate → GKE",
    icon: Cloud,
    from: "AWS ECS Fargate",
    to: "GCP GKE + Workload Identity",
    metrics: [
      { value: "0", label: "Downtime during cutover" },
      { value: "Route 53", label: "Moved to Cloud DNS" }
    ],
    description: "Led the migration of the Wyzard AI platform from AWS to GCP. Mapped AWS IAM roles to GCP Workload Identity, resolved ARM (Graviton) to x86 package dependencies, transitioned from ECS to GKE and enforced GitOps delivery via Argo CD with zero production downtime."
  },
  {
    id: "messaging-msak",
    title: "Messaging Infrastructure",
    subtitle: "Confluent → GCP MSAK",
    icon: Network,
    from: "Confluent Cloud",
    to: "GCP Managed Service for Kafka",
    metrics: [
      { value: "~88%", label: "Reduction in messaging costs" },
      { value: "0", label: "Application code rewrites" }
    ],
    description: "Moved event streaming from Confluent to Google Cloud's managed Kafka. Monthly messaging cost fell by about 88%. The cutover finished inside a 4-hour window, with no lost messages and no application code changes."
  },
  {
    id: "observability-datadog",
    title: "Observability at Scale",
    subtitle: "ASTRA (OLX) Telemetry",
    icon: Activity,
    from: "New Relic APM",
    to: "Datadog and Grafana Loki",
    metrics: [
      { value: "9M+ MAU", label: "Platform scale (support role)" },
      { value: "25%", label: "Fewer noisy alerts" }
    ],
    description: "Supported the New Relic to Datadog observability migration for ASTRA (OLX Indonesia) across 80+ microservices serving 9M+ MAU, routing logs to Grafana Loki and tuning alert thresholds to cut alert noise by 25%."
  },
  {
    id: "database-mongodb",
    title: "Database Infrastructure",
    subtitle: "Atlas → GKE Self-Managed",
    icon: Database,
    from: "MongoDB Atlas",
    to: "GKE Community Operator + mongot",
    metrics: [
      { value: "0", label: "Application code rewrites" },
      { value: "Self-Managed", label: "Full governance on GKE" }
    ],
    description: "Migrated MongoDB workloads from MongoDB Atlas to a self-managed replica set on GKE using the MongoDB Community Kubernetes Operator and in-cluster mongot search daemon, cutting database licensing costs and establishing full infrastructure governance with zero application code rewrites."
  }
];
