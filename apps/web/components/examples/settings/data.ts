export type SettingsSection =
  | "profile"
  | "notifications"
  | "appearance"
  | "team"
  | "security"
  | "billing"
  | "danger";

export type NotificationKey =
  | "failedPayments"
  | "disputes"
  | "weeklyDigest"
  | "newSignIns"
  | "keyRotation"
  | "changelog";

export type TeamRole = "Owner" | "Admin" | "Analyst" | "Read-only";

export type TeamMember = {
  id: string;
  name: string;
  email: string;
  initials: string;
  role: TeamRole;
  mfa: boolean;
  status: "Active" | "Invited";
  lastActive: string;
};

export type ActiveSession = {
  id: string;
  device: string;
  location: string;
  ip: string;
  lastSeen: string;
  current: boolean;
};

export const SECTION_GROUPS: readonly {
  title: string;
  items: readonly {
    id: SettingsSection;
    label: string;
    shortLabel: string;
    description: string;
  }[];
}[] = [
  {
    title: "Account",
    items: [
      {
        id: "profile",
        label: "Profile",
        shortLabel: "Profile",
        description: "Identity, focus areas, and localization",
      },
      {
        id: "notifications",
        label: "Notifications",
        shortLabel: "Alerts",
        description: "Channels, quiet hours, and alert rules",
      },
      {
        id: "appearance",
        label: "Appearance",
        shortLabel: "Look",
        description: "Density, scale, and timestamp display",
      },
    ],
  },
  {
    title: "Workspace",
    items: [
      {
        id: "team",
        label: "Team & roles",
        shortLabel: "Team",
        description: "Seat quota, invitations, and RBAC roles",
      },
      {
        id: "security",
        label: "API & security",
        shortLabel: "Security",
        description: "SSO posture, signing keys, and sessions",
      },
      {
        id: "billing",
        label: "Billing",
        shortLabel: "Billing",
        description: "Plan, seat calculator, meters, and invoices",
      },
      {
        id: "danger",
        label: "Danger zone",
        shortLabel: "Danger",
        description: "Export, transfer, and permanent deletion",
      },
    ],
  },
];

export const ALL_SECTIONS = SECTION_GROUPS.flatMap((g) => g.items);

export const TIMEZONES = [
  { value: "Europe/Paris", label: "Europe/Paris (UTC+01:00)" },
  { value: "Europe/London", label: "Europe/London (UTC+00:00)" },
  { value: "America/New_York", label: "America/New_York (UTC-05:00)" },
  { value: "America/Los_Angeles", label: "America/Los_Angeles (UTC-08:00)" },
  { value: "Asia/Tokyo", label: "Asia/Tokyo (UTC+09:00)" },
  { value: "UTC", label: "UTC (Coordinated Universal Time)" },
];

export const LANGUAGES = [
  { value: "en-US", label: "English (US)" },
  { value: "en-GB", label: "English (UK)" },
  { value: "fr-FR", label: "Français (France)" },
  { value: "de-DE", label: "Deutsch (Deutschland)" },
];

export const QUIET_HOURS = [
  { value: "19:00", label: "19:00" },
  { value: "20:00", label: "20:00" },
  { value: "21:00", label: "21:00" },
  { value: "22:00", label: "22:00" },
  { value: "07:00", label: "07:00" },
  { value: "08:00", label: "08:00" },
  { value: "09:00", label: "09:00" },
];

export const DEFAULT_PROFILE = {
  name: "Nadia Benali",
  handle: "nadia.b",
  email: "nadia@kestrel.app",
  title: "Operations Lead",
  bio: "Leads merchant onboarding, settlement reliability, and European compliance workflows for Kestrel.",
  timezone: "Europe/Paris",
  language: "en-US",
};

export const FOCUS_SUGGESTIONS = [
  { value: "settlements", label: "Settlements" },
  { value: "sepa", label: "SEPA Instant" },
  { value: "compliance", label: "Compliance" },
  { value: "webhooks", label: "Webhooks" },
  { value: "risk", label: "Risk & 3DS2" },
] as const;

export const DIGEST_OPTIONS = [
  { value: "instant", name: "Instant", detail: "Send alerts immediately as events occur." },
  { value: "hourly", name: "Hourly rollup", detail: "Batch non-critical alerts every 60 minutes." },
  { value: "daily", name: "Daily digest", detail: "One summary email at 09:00 local time." },
] as const;

export const NOTIFICATION_GROUPS: readonly {
  title: string;
  items: readonly {
    key: NotificationKey;
    label: string;
    description: string;
  }[];
}[] = [
  {
    title: "Billing & orders",
    items: [
      {
        key: "failedPayments",
        label: "Failed payments",
        description: "Email immediately when a charge or scheduled payout fails.",
      },
      {
        key: "disputes",
        label: "Disputes and chargebacks",
        description: "Notify workspace admins as soon as a card dispute opens.",
      },
      {
        key: "weeklyDigest",
        label: "Weekly revenue digest",
        description: "Summary of gross volume and refunds every Monday at 09:00.",
      },
    ],
  },
  {
    title: "Security & workspace",
    items: [
      {
        key: "newSignIns",
        label: "New device sign-ins",
        description: "Alert when your account signs in from an unrecognised browser.",
      },
      {
        key: "keyRotation",
        label: "API key rotation reminders",
        description: "Remind 14 days before a live signing secret expires.",
      },
      {
        key: "changelog",
        label: "Product changelog",
        description: "Monthly notes covering new webhooks and SDK updates.",
      },
    ],
  },
];

export const DEFAULT_NOTIFICATIONS: Record<NotificationKey, boolean> = {
  failedPayments: true,
  disputes: true,
  weeklyDigest: false,
  newSignIns: true,
  keyRotation: true,
  changelog: false,
};

export const DENSITY_OPTIONS = [
  {
    value: "comfortable",
    name: "Comfortable",
    detail: "Balanced padding for daily monitoring and review.",
    meta: "Default",
  },
  {
    value: "compact",
    name: "Compact",
    detail: "Tighter table rows to keep more orders above the fold.",
    meta: "High density",
  },
  {
    value: "spacious",
    name: "Spacious",
    detail: "Generous line spacing for longer audit logs and docs.",
    meta: "Relaxed",
  },
] as const;

export const ROLE_OPTIONS: readonly { value: TeamRole; label: string }[] = [
  { value: "Owner", label: "Owner" },
  { value: "Admin", label: "Admin" },
  { value: "Analyst", label: "Analyst" },
  { value: "Read-only", label: "Read-only" },
];

export const INITIAL_TEAM: readonly TeamMember[] = [
  {
    id: "m-1",
    name: "Nadia Benali",
    email: "nadia@kestrel.app",
    initials: "NB",
    role: "Owner",
    mfa: true,
    status: "Active",
    lastActive: "Online now",
  },
  {
    id: "m-2",
    name: "Tomasz Kowalski",
    email: "tomasz@kestrel.app",
    initials: "TK",
    role: "Admin",
    mfa: true,
    status: "Active",
    lastActive: "14m ago",
  },
  {
    id: "m-3",
    name: "Claire Dubois",
    email: "claire@kestrel.app",
    initials: "CD",
    role: "Admin",
    mfa: true,
    status: "Active",
    lastActive: "1h ago",
  },
  {
    id: "m-4",
    name: "Kenji Sato",
    email: "kenji@kestrel.app",
    initials: "KS",
    role: "Analyst",
    mfa: true,
    status: "Active",
    lastActive: "2h ago",
  },
  {
    id: "m-5",
    name: "Priya Nair",
    email: "priya@kestrel.app",
    initials: "PN",
    role: "Analyst",
    mfa: false,
    status: "Active",
    lastActive: "Yesterday",
  },
  {
    id: "m-6",
    name: "David Lindqvist",
    email: "david@kestrel.app",
    initials: "DL",
    role: "Read-only",
    mfa: true,
    status: "Invited",
    lastActive: "Pending invite",
  },
];

export const INITIAL_SESSIONS: readonly ActiveSession[] = [
  {
    id: "sess-1",
    device: "MacBook Pro 16 · Chrome 131",
    location: "Paris, France",
    ip: "185.42.19.88",
    lastSeen: "Current session",
    current: true,
  },
  {
    id: "sess-2",
    device: "iPhone 16 Pro · Kestrel iOS",
    location: "Paris, France",
    ip: "185.42.19.91",
    lastSeen: "34 minutes ago",
    current: false,
  },
  {
    id: "sess-3",
    device: "Linux Workstation · Firefox 133",
    location: "Frankfurt, Germany",
    ip: "91.198.174.12",
    lastSeen: "2 days ago",
    current: false,
  },
];

export const INVOICES = [
  { id: "INV-2026-12", date: "Dec 01, 2026", seats: "12 seats", amount: "$386.00", status: "Paid" },
  { id: "INV-2026-11", date: "Nov 01, 2026", seats: "12 seats", amount: "$386.00", status: "Paid" },
  { id: "INV-2026-10", date: "Oct 01, 2026", seats: "10 seats", amount: "$338.00", status: "Paid" },
  { id: "INV-2026-09", date: "Sep 01, 2026", seats: "10 seats", amount: "$338.00", status: "Paid" },
] as const;

export const WORKSPACE_INFO = {
  slug: "kestrel-eu",
  region: "Frankfurt (eu-central)",
  plan: "Growth · 12 seats",
  created: "Mar 14, 2025",
  ordersCount: "1,428",
  webhooksCount: "6",
} as const;
