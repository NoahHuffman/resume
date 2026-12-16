export type ProjectArchitectureItem = {
  label: string;
  title: string;
  description: string;
};

export type Project = {
  slug: string;
  href: string;
  eyebrow: string;
  title: string;
  summary: string;
  description: string;
  tags: readonly string[];
  ctaLabel: string;
  liveUrl?: string;
  liveLabel?: string;
  liveNote?: string;
  capabilities: readonly string[];
  architecture: readonly ProjectArchitectureItem[];
};

export const projects: readonly Project[] = [
  {
    slug: "route-collect",
    href: "/projects/route-collect",
    eyebrow: "Mobile + Web Platform · Solo Developer",
    title: "Route Collect & Dispatch",
    summary:
      "Commercial waste collection route planner, turn-by-turn Android navigation app, and web dispatch dashboard.",
    description:
      "An end-to-end fleet routing platform pairing an Expo/React Native driver app with a Cloudflare Pages web dashboard. Drivers get turn-by-turn navigation tuned for heavy trucks and curbside pickup, while dispatchers import customer lists, schedule recurring routes, and track live runs.",
    tags: [
      "React Native",
      "Expo",
      "Mapbox SDK",
      "Supabase",
      "Cloudflare Pages",
      "TypeScript",
    ],
    ctaLabel: "Read case study",
    liveUrl: "https://dispatch.huffmansoftware.com",
    liveLabel: "dispatch.huffmansoftware.com",
    liveNote: "Sign-in required",
    capabilities: [
      "Custom native Android module integrating Mapbox Navigation SDK 3.36 with maneuver banners, lane guidance, voice prompts, and automatic rerouting.",
      "Shared route optimizer with a sparse drive-time cache, curbside approach constraints, and truck physical limits (height, width, and weight).",
      "Offline-first driver workflow: cached route plans, GPS check-ins, and issue reports with up to three attached photos.",
      "Web dispatch dashboard supporting CSV/Excel customer imports, recurring route schedules, driver assignments, and real-time fleet activity.",
    ],
    architecture: [
      {
        label: "Mobile App",
        title: "Expo, React Native & Native Mapbox",
        description:
          "Built on Expo SDK 58 and React Native with a custom native navigation module, Sentry source-map uploads, and EAS cloud build environments.",
      },
      {
        label: "Dispatch Web",
        title: "Cloudflare Pages & Shared Optimizer",
        description:
          "Zero-framework ES module web dashboard bundled with esbuild, sharing route sequencing and road-snapping logic with the mobile client.",
      },
      {
        label: "Backend & Security",
        title: "Supabase PostgreSQL, RLS & Custom SMTP",
        description:
          "Multi-tenant company workspace schema with Row-Level Security, Realtime updates, account deletion workflows, and Resend transactional email.",
      },
    ],
  },
  {
    slug: "budget",
    href: "/projects/budget",
    eyebrow: "Personal Finance PWA · Solo Developer",
    title: "Zero-Based Budget",
    summary:
      "EveryDollar-style monthly budgeting app with drag-and-drop transaction tracking, Plaid bank sync, and enforced 2FA.",
    description:
      "A mobile-first personal finance progressive web app built around zero-based monthly budgeting. Tracks income, expense groups, and multi-month sinking funds with automated bank syncing and strict database-level security.",
    tags: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Plaid API",
      "Tailwind CSS",
      "Vercel",
    ],
    ctaLabel: "Read case study",
    liveUrl: "https://budget.huffmansoftware.com",
    liveLabel: "budget.huffmansoftware.com",
    liveNote: "Private instance",
    capabilities: [
      "Monthly zero-based budget planner with income/expense groups, progress bars, Remaining/Spent toggle, and carry-over sinking funds.",
      "Drag-and-drop transaction bubbles (@dnd-kit) for mobile tracking, split transactions, refund credits, and fast-tracking category suggestions.",
      "Automated Plaid bank synchronization via on-demand sync and a daily Vercel cron job (/api/cron/sync).",
      "Hardened authentication: sign-ups disabled, mandatory TOTP authenticator enrollment, and PostgreSQL RLS policies requiring aal2 sessions on every table.",
    ],
    architecture: [
      {
        label: "Frontend",
        title: "Next.js 15 App Router & PWA",
        description:
          "Responsive mobile-first UI styled with Tailwind CSS v4, custom manifest/icons for home-screen install, and Vitest coverage for budget math.",
      },
      {
        label: "Bank Sync",
        title: "Plaid API & Vercel Cron",
        description:
          "Server-only Plaid token exchange and incremental transaction sync. Access tokens are isolated in a service-role-only table.",
      },
      {
        label: "Database & Auth",
        title: "Supabase Schema Isolation & AAL2 RLS",
        description:
          "Dedicated PostgreSQL schema with Row-Level Security enforcing TOTP multi-factor authentication at the database layer.",
      },
    ],
  },
  {
    slug: "sign-tracker",
    href: "/sign-tracker",
    eyebrow: "Freelance Mobile App · Solo Developer",
    title: "Sign Tracker",
    summary:
      "Field-ops mobile app for a junk removal crew to map yard signs, attach photos, organize jobs, and route pickups.",
    description:
      "Built for a local junk removal crew to replace manual spreadsheets with a shared live map. Crew members drop pins with photos, group signs by job, sync status changes in real time, and order stops for pickup routes.",
    tags: ["React Native", "Expo", "Firebase", "Mapbox"],
    ctaLabel: "Watch demo & details",
    capabilities: [
      "Shared interactive Mapbox map for placing, filtering, and updating sign locations in the field.",
      "Photo attachments stored in Firebase Storage and linked to specific jobs and sign records.",
      "Real-time Firestore sync across crew devices with route stop ordering for pickup runs.",
    ],
    architecture: [
      {
        label: "Mobile",
        title: "React Native & Mapbox",
        description:
          "Cross-platform mobile interface with GPS location capture, camera integration, and custom map pins.",
      },
      {
        label: "Backend",
        title: "Firebase Auth, Firestore & Storage",
        description:
          "Serverless real-time data sync and photo storage designed for fast field updates.",
      },
    ],
  },
  {
    slug: "service-marketplace",
    href: "/projects/service-marketplace",
    eyebrow: "Mobile Marketplace · Solo Developer",
    title: "Service Marketplace",
    summary:
      "On-demand home-services marketplace with a request wizard, timed company bidding, live ETA tracking, and Stripe.",
    description:
      "A two-sided React Native marketplace connecting homeowners with local repair companies. Supports a guided customer request flow, time-limited provider bids, live arrival tracking, and role-based company workspaces.",
    tags: [
      "React Native",
      "Expo Router",
      "TypeScript",
      "Supabase",
      "Stripe",
      "TanStack Query",
    ],
    ctaLabel: "Read case study",
    capabilities: [
      "Four-step customer request wizard with Zod runtime validation, photo attachments, and address management.",
      "Time-limited bidding windows where service companies submit competitive quotes and assign technicians.",
      "Live technician location tracking and ETA updates as pros travel to the job site, plus Stripe payment flows.",
      "Clean service-layer abstraction that toggles seamlessly between an offline mock engine and a live Supabase + Stripe backend.",
    ],
    architecture: [
      {
        label: "Client Architecture",
        title: "Expo Router, TanStack Query & Zustand",
        description:
          "File-based navigation with typed domain models, integer-cents currency handling, and Zod form validation.",
      },
      {
        label: "Permissions",
        title: "Company Workspaces & Capabilities",
        description:
          "Granular admin, owner, and technician capability flags enforced both in UI workspaces and PostgreSQL RLS.",
      },
      {
        label: "Backend",
        title: "Supabase Realtime, Storage & Stripe",
        description:
          "Real-time job lifecycle updates, live location channels, and Stripe React Native payment integration.",
      },
    ],
  },
];

export type SkillGroup = {
  title: string;
  items: readonly string[];
};

export const skillGroups: readonly SkillGroup[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "Java", "Python", "SQL", "SCSS"],
  },
  {
    title: "Frontend & Web",
    items: [
      "Angular",
      "Next.js",
      "React",
      "RxJS",
      "Tailwind CSS",
      "TanStack Query",
    ],
  },
  {
    title: "Mobile",
    items: [
      "React Native",
      "Expo",
      "Expo Router",
      "Android",
      "Native Modules",
      "Offline-First Sync",
    ],
  },
  {
    title: "Backend & Cloud",
    items: [
      "AWS",
      "Lambda",
      "API Gateway",
      "EventBridge",
      "DynamoDB",
      "CDK",
      "Node.js",
      "Spring",
      "Supabase",
      "Firebase",
    ],
  },
  {
    title: "Data, Maps & Integrations",
    items: [
      "PostgreSQL",
      "Row-Level Security",
      "MySQL",
      "OpenSearch",
      "Mapbox",
      "Google Maps API",
      "Plaid API",
      "Stripe",
    ],
  },
  {
    title: "DevOps & Testing",
    items: [
      "Git",
      "GitHub",
      "GitLab",
      "Docker",
      "Jenkins",
      "Vercel",
      "Cloudflare Pages",
      "Sentry",
      "Jest",
      "Vitest",
    ],
  },
];

export const careerHighlights = [
  {
    value: "500+ fleets",
    label: "Waste companies running the Angular & AWS platform I build at ESG",
  },
  {
    value: "37.5% team output",
    label: "3.0× team average sprint velocity across 8 sprints on a 6-dev team",
  },
  {
    value: "Angular v13 → v21",
    label: "Led framework modernization to standalone components and signals",
  },
  {
    value: "Web, Mobile & Cloud",
    label:
      "Built full-stack web & mobile apps with Next.js, React Native, AWS & Supabase",
  },
] as const;

export function getProjectBySlug(slug: string): Project {
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    throw new Error(`Unknown project slug: ${slug}`);
  }
  return project;
}
