import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckCircle2Icon,
  CommandIcon,
  KeyboardIcon,
  LayersIcon,
  ShieldCheckIcon,
  SlidersHorizontalIcon,
  SparklesIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Examples",
  description: "Full application screens built exclusively from EntApex UI components.",
};

type ExampleSlug = "dashboard" | "authentication" | "settings" | "tasks";

type ExampleMeta = {
  slug: ExampleSlug;
  kicker: string;
  title: string;
  description: string;
  highlights: readonly string[];
  parts: readonly string[];
};

const EXAMPLES: readonly ExampleMeta[] = [
  {
    slug: "dashboard",
    kicker: "Revenue & operations",
    title: "Dashboard",
    description:
      "Multi-view analytics workspace with KPI sparklines, dual-series revenue curves, channel & method breakdowns, activity timeline, order inspector drawer, and ⌘K command jump.",
    highlights: [
      "7 live sidebar views + workspace switcher",
      "Dual-series SVG chart with hover readout",
      "Order inspector drawer & webhook test trigger",
    ],
    parts: [
      "Command",
      "Drawer",
      "HoverCard",
      "Menu",
      "Meter",
      "Popover",
      "Progress",
      "SegmentedControl",
      "Tabs",
      "Timeline",
    ],
  },
  {
    slug: "authentication",
    kicker: "Identity & access",
    title: "Authentication",
    description:
      "Split-screen enterprise sign-in and onboarding flow with data residency selector, password strength meter, recovery dialog, OAuth & passkey triggers, and 6-digit OTP verification.",
    highlights: [
      "Split-screen residency & security telemetry",
      "Live password strength meter & checklist",
      "6-digit OTP with recovery-code fallback",
    ],
    parts: [
      "Button",
      "Checkbox",
      "Dialog",
      "Field",
      "Meter",
      "OTPInput",
      "PasswordInput",
      "Popover",
      "SegmentedControl",
      "Tabs",
    ],
  },
  {
    slug: "settings",
    kicker: "Workspace administration",
    title: "Settings",
    description:
      "Seven-section account and organization preferences covering profile focus tokens, notification rules, live appearance preview, team roles, API keys, seat billing, and danger zone.",
    highlights: [
      "Live interactive appearance preview panel",
      "TokenInput tags, seat NumberInput & Meters",
      "Team invites, API key rotation & AlertDialog",
    ],
    parts: [
      "AlertDialog",
      "Dialog",
      "Meter",
      "NumberInput",
      "RadioGroup",
      "Select",
      "Slider",
      "Switch",
      "Tabs",
      "TokenInput",
    ],
  },
  {
    slug: "tasks",
    kicker: "Sprint & issue tracking",
    title: "Tasks",
    description:
      "Linear-inspired issue tracker with sprint completion bar, interactive Table and Kanban Board views, multi-faceted filters, bulk actions, and a full task inspector with subtasks and comments.",
    highlights: [
      "Switch cleanly between Table and Board views",
      "Interactive task inspector with subtask Progress",
      "Bulk priority, assignee & completion actions",
    ],
    parts: [
      "Avatar",
      "Checkbox",
      "Dialog",
      "HoverCard",
      "Menu",
      "Pagination",
      "Progress",
      "SegmentedControl",
      "Select",
      "Timeline",
    ],
  },
];

function DashboardMiniPreview() {
  return (
    <div
      aria-hidden="true"
      className="grid h-56 w-full min-w-0 overflow-hidden rounded-xl border bg-background text-[10px] leading-tight select-none sm:grid-cols-[5.5rem_minmax(0,1fr)]"
    >
      <div className="hidden flex-col border-r bg-card p-2 sm:flex">
        <div className="flex items-center gap-1.5 border-b pb-2">
          <span className="grid size-4 shrink-0 place-items-center rounded bg-brand font-heading font-semibold text-[9px] text-brand-foreground">
            K
          </span>
          <div className="min-w-0">
            <p className="truncate font-semibold text-foreground">Kestrel</p>
            <p className="truncate font-mono text-[8px] text-muted-foreground">eu-live</p>
          </div>
        </div>
        <div className="mt-2 flex flex-col gap-1">
          <span className="rounded bg-brand-soft px-1.5 py-1 font-medium text-brand-soft-foreground">
            Overview
          </span>
          <span className="px-1.5 py-0.5 text-muted-foreground">Analytics</span>
          <span className="flex items-center justify-between px-1.5 py-0.5 text-muted-foreground">
            <span>Orders</span>
            <span className="rounded bg-muted px-1 font-mono text-[8px] tabular-nums">7</span>
          </span>
          <span className="px-1.5 py-0.5 text-muted-foreground">Customers</span>
          <span className="px-1.5 py-0.5 text-muted-foreground">Payouts</span>
        </div>
        <div className="mt-auto rounded-md border bg-background p-1.5">
          <div className="flex items-center justify-between font-mono text-[8px] text-muted-foreground tabular-nums">
            <span>Quota</span>
            <span>68%</span>
          </div>
          <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full w-2/3 rounded-full bg-brand" />
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-2 p-2.5">
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { label: "Gross rev", val: "$84,290", delta: "+12.4%" },
            { label: "Orders", val: "1,428", delta: "+8.7%" },
            { label: "Conv.", val: "3.84%", delta: "+0.24%" },
          ].map((tile) => (
            <div key={tile.label} className="rounded-lg border bg-card p-1.5">
              <p className="truncate text-[8px] text-muted-foreground">{tile.label}</p>
              <p className="mt-0.5 font-heading font-semibold text-xs text-foreground tabular-nums">
                {tile.val}
              </p>
              <span className="mt-0.5 inline-flex items-center gap-0.5 rounded bg-success-soft px-1 py-px font-mono text-[8px] text-success-foreground tabular-nums">
                <ArrowUpRightIcon className="size-2" />
                {tile.delta}
              </span>
            </div>
          ))}
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] gap-1.5">
          <div className="flex flex-col justify-between rounded-lg border bg-card p-2">
            <div className="flex items-center justify-between">
              <span className="font-medium text-foreground">Revenue curve</span>
              <span className="rounded border bg-background px-1 py-px font-mono text-[8px] text-muted-foreground">
                30d
              </span>
            </div>
            <svg aria-hidden="true" viewBox="0 0 180 64" className="h-16 w-full overflow-visible">
              <line x1="0" y1="56" x2="180" y2="56" className="stroke-border" strokeWidth="1" />
              <line
                x1="0"
                y1="30"
                x2="180"
                y2="30"
                className="stroke-border"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              <path
                d="M0 48 C28 45, 44 40, 72 36 C100 32, 130 28, 180 18"
                fill="none"
                className="stroke-faint/60"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <path
                d="M0 44 C26 38, 48 42, 74 28 C104 16, 134 22, 180 8 L180 56 L0 56 Z"
                className="fill-brand-soft/80"
              />
              <path
                d="M0 44 C26 38, 48 42, 74 28 C104 16, 134 22, 180 8"
                fill="none"
                className="stroke-brand"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="180" cy="8" r="3" className="fill-brand stroke-card" strokeWidth="1.5" />
            </svg>
            <div className="flex items-center justify-between font-mono text-[8px] text-muted-foreground tabular-nums">
              <span>Nov 10</span>
              <span className="text-foreground">Peak $9,180</span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-lg border bg-card p-2">
            <span className="font-medium text-foreground">Top channels</span>
            <div className="flex flex-col gap-1.5">
              {[
                { name: "Direct", pct: "w-[84%]", label: "42%" },
                { name: "Partner", pct: "w-[54%]", label: "27%" },
                { name: "Organic", pct: "w-[32%]", label: "15%" },
              ].map((ch) => (
                <div key={ch.name} className="flex flex-col gap-0.5">
                  <div className="flex justify-between text-[8px] tabular-nums">
                    <span className="text-muted-foreground">{ch.name}</span>
                    <span className="font-mono text-foreground">{ch.label}</span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
                    <div className={`h-full rounded-full bg-brand ${ch.pct}`} />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t pt-1 font-mono text-[8px] text-muted-foreground tabular-nums">
              <span>Next payout</span>
              <span className="text-success-foreground">$18.4k</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AuthMiniPreview() {
  return (
    <div
      aria-hidden="true"
      className="grid h-56 w-full min-w-0 overflow-hidden rounded-xl border bg-background text-[10px] leading-tight select-none sm:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]"
    >
      <div className="hidden flex-col justify-between border-r bg-[radial-gradient(var(--art-line)_1px,transparent_1px)] bg-card bg-size-[12px_12px] p-3 sm:flex">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="grid size-4 place-items-center rounded bg-brand font-heading font-semibold text-[9px] text-brand-foreground">
              K
            </span>
            <span className="font-heading font-semibold text-foreground">Kestrel</span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border bg-background px-1.5 py-0.5 font-mono text-[8px] text-success-foreground">
            <span className="size-1.5 rounded-full bg-success" />
            99.99%
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          <p className="font-heading font-semibold text-foreground text-xs leading-snug">
            Settlement auth built for precision.
          </p>
          <div className="rounded-lg border bg-card/95 p-2 shadow-xs">
            <div className="flex items-center justify-between font-mono text-[8px] text-muted-foreground">
              <span>Residency</span>
              <span className="text-brand">eu-central</span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {["SOC 2 II", "Passkeys", "3DS2"].map((tag) => (
                <span
                  key={tag}
                  className="rounded border bg-background px-1 py-px font-mono text-[8px] text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-[8px] text-muted-foreground">
          <ShieldCheckIcon className="size-3 shrink-0 text-brand" />
          <span className="truncate">Hardware keys & 6-digit OTP</span>
        </div>
      </div>

      <div className="flex items-center justify-center bg-background p-3">
        <div className="flex w-full max-w-[12.5rem] flex-col gap-2 rounded-xl border bg-card p-2.5 shadow-xs">
          <div className="grid grid-cols-2 rounded-md bg-muted p-0.5 text-center font-medium text-[8px]">
            <span className="rounded bg-card py-0.5 text-foreground shadow-xs">Sign in</span>
            <span className="py-0.5 text-muted-foreground">Create</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[8px] text-muted-foreground">Work email</span>
            <div className="rounded-md border bg-background px-2 py-1 font-mono text-[8px] text-foreground">
              nadia@kestrel.app
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-[8px]">
              <span className="text-muted-foreground">Password</span>
              <span className="text-brand">Reset?</span>
            </div>
            <div className="rounded-md border bg-background px-2 py-1 font-mono text-[8px] text-muted-foreground">
              ••••••••••••
            </div>
          </div>
          <div className="rounded-md bg-brand py-1 text-center font-medium text-[9px] text-brand-foreground">
            Continue → 2FA
          </div>
          <div className="grid grid-cols-3 gap-1 pt-0.5 text-center font-mono text-[8px] text-muted-foreground">
            <span className="rounded border bg-background py-0.5">GitHub</span>
            <span className="rounded border bg-background py-0.5">Google</span>
            <span className="rounded border bg-background py-0.5">SSO</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsMiniPreview() {
  return (
    <div
      aria-hidden="true"
      className="grid h-56 w-full min-w-0 overflow-hidden rounded-xl border bg-background text-[10px] leading-tight select-none sm:grid-cols-[6rem_minmax(0,1fr)]"
    >
      <div className="hidden flex-col gap-1 border-r bg-card p-2 sm:flex">
        <span className="px-1.5 font-mono text-[8px] text-faint uppercase">Account</span>
        <span className="rounded bg-brand-soft px-1.5 py-1 font-medium text-brand-soft-foreground">
          Profile
        </span>
        <span className="px-1.5 py-0.5 text-muted-foreground">Notifications</span>
        <span className="px-1.5 py-0.5 text-muted-foreground">Appearance</span>
        <span className="mt-1.5 px-1.5 font-mono text-[8px] text-faint uppercase">Workspace</span>
        <span className="px-1.5 py-0.5 text-muted-foreground">Team & roles</span>
        <span className="px-1.5 py-0.5 text-muted-foreground">API & keys</span>
        <span className="px-1.5 py-0.5 text-muted-foreground">Billing</span>
        <span className="mt-auto px-1.5 py-0.5 text-destructive">Danger zone</span>
      </div>

      <div className="flex min-w-0 flex-col gap-2 p-2.5">
        <div className="flex items-center justify-between rounded-lg border bg-card p-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-soft font-semibold text-[10px] text-brand-soft-foreground">
              NB
            </span>
            <div className="min-w-0">
              <p className="truncate font-semibold text-foreground">Nadia Benali</p>
              <p className="truncate font-mono text-[8px] text-muted-foreground">
                nadia@kestrel.app · EU
              </p>
            </div>
          </div>
          <span className="rounded-md border bg-background px-1.5 py-0.5 font-mono text-[8px] text-success-foreground">
            Verified
          </span>
        </div>

        <div className="rounded-lg border bg-card p-2">
          <p className="text-[8px] text-muted-foreground">Focus areas</p>
          <div className="mt-1 flex flex-wrap gap-1">
            {["Settlements", "SEPA Instant", "Compliance"].map((tok) => (
              <span
                key={tok}
                className="rounded bg-brand-soft px-1.5 py-0.5 font-medium text-[8px] text-brand-soft-foreground"
              >
                {tok} ×
              </span>
            ))}
          </div>
        </div>

        <div className="mt-auto grid grid-cols-2 gap-1.5">
          <div className="flex items-center justify-between rounded-lg border bg-card px-2 py-1.5">
            <span className="text-[8px] text-foreground">Failed alerts</span>
            <span className="flex h-3 w-5 items-center justify-end rounded-full bg-brand p-0.5">
              <span className="size-2 rounded-full bg-brand-foreground" />
            </span>
          </div>
          <div className="flex items-center justify-between rounded-lg border bg-card px-2 py-1.5 font-mono text-[8px] tabular-nums">
            <span className="text-muted-foreground">Seats</span>
            <span className="font-semibold text-foreground">8 / 12</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function TasksMiniPreview() {
  return (
    <div
      aria-hidden="true"
      className="flex h-56 w-full min-w-0 flex-col overflow-hidden rounded-xl border bg-background text-[10px] leading-tight select-none"
    >
      <div className="flex items-center justify-between border-b bg-card px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-foreground">Sprint 42</span>
          <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[8px] text-muted-foreground tabular-nums">
            24 issues
          </span>
          <div className="hidden h-1.5 w-14 overflow-hidden rounded-full bg-muted sm:block">
            <div className="h-full w-3/5 rounded-full bg-brand" />
          </div>
        </div>
        <div className="flex items-center gap-1">
          <span className="rounded bg-brand-soft px-1.5 py-0.5 font-medium text-[8px] text-brand-soft-foreground">
            Table
          </span>
          <span className="px-1.5 py-0.5 text-[8px] text-muted-foreground">Board</span>
          <span className="ml-1 rounded bg-brand px-1.5 py-0.5 font-medium text-[8px] text-brand-foreground">
            + New
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col divide-y bg-card">
        {[
          {
            id: "KES-241",
            tag: "Bug",
            tagTone: "border-destructive/30 bg-destructive/10 text-destructive",
            title: "Enforce idempotency keys on batch payout retries",
            status: "In Progress",
            pts: "5 pt",
            initials: "TK",
            selected: true,
          },
          {
            id: "KES-240",
            tag: "Feature",
            tagTone: "border-brand/25 bg-brand-soft text-brand-soft-foreground",
            title: "Add SEPA Instant column to ledger CSV export",
            status: "In Review",
            pts: "3 pt",
            initials: "NB",
            selected: false,
          },
          {
            id: "KES-239",
            tag: "Infra",
            tagTone: "border-border bg-muted text-muted-foreground",
            title: "Rotate webhook HMAC signing keys safely",
            status: "In Progress",
            pts: "5 pt",
            initials: "KS",
            selected: false,
          },
          {
            id: "KES-237",
            tag: "Bug",
            tagTone: "border-destructive/30 bg-destructive/10 text-destructive",
            title: "Fix timezone offset drift in digest scheduler",
            status: "Done",
            pts: "2 pt",
            initials: "PN",
            selected: false,
          },
        ].map((row) => (
          <div
            key={row.id}
            className={`flex items-center gap-2 px-3 py-2 ${row.selected ? "bg-brand-soft/35" : ""}`}
          >
            <span
              className={`size-3 shrink-0 rounded-xs border ${
                row.selected ? "border-brand bg-brand" : "border-border bg-background"
              }`}
            />
            <span className="w-11 shrink-0 font-mono text-[8px] text-muted-foreground tabular-nums">
              {row.id}
            </span>
            <span
              className={`shrink-0 rounded border px-1 py-px font-medium text-[8px] ${row.tagTone}`}
            >
              {row.tag}
            </span>
            <span className="min-w-0 flex-1 truncate font-medium text-foreground">{row.title}</span>
            <span className="hidden shrink-0 font-mono text-[8px] text-muted-foreground tabular-nums sm:inline">
              {row.pts}
            </span>
            <span className="grid size-4 shrink-0 place-items-center rounded-full bg-muted font-mono text-[7px] text-foreground">
              {row.initials}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t bg-background px-3 py-1.5 font-mono text-[8px] text-muted-foreground tabular-nums">
        <span className="text-foreground">1 selected · Mark done</span>
        <span>Page 1 of 3</span>
      </div>
    </div>
  );
}

function ExamplePreview({ slug }: { slug: ExampleSlug }) {
  if (slug === "dashboard") return <DashboardMiniPreview />;
  if (slug === "authentication") return <AuthMiniPreview />;
  if (slug === "settings") return <SettingsMiniPreview />;
  return <TasksMiniPreview />;
}

const GUARANTEES = [
  {
    icon: LayersIcon,
    title: "100% EntApex UI kit",
    detail:
      "Every dialog, drawer, select, switch, meter, timeline, and menu comes from components/kit.",
  },
  {
    icon: SlidersHorizontalIcon,
    title: "Live Customize sync",
    detail:
      "Switch between Classic, Compact, Soft, Sharp, and Dense presets and watch spacing adapt.",
  },
  {
    icon: KeyboardIcon,
    title: "Keyboard & screen-reader ready",
    detail:
      "Full roving focus, Escape dismissal, tabular metrics, and zero horizontal overflow on 375 px.",
  },
  {
    icon: CommandIcon,
    title: "Interactive end-to-end",
    detail:
      "Real filtering, drawers, inline validation, OTP verification, task comments, and command palettes.",
  },
] as const;

export default function ExamplesIndexPage() {
  return (
    <div className="flex flex-col gap-8">
      <section aria-label="Example screens" className="grid gap-6 md:grid-cols-2">
        {EXAMPLES.map((example) => (
          <Link
            key={example.slug}
            href={`/examples/${example.slug}`}
            className="group flex min-w-0 flex-col gap-5 overflow-hidden rounded-2xl border bg-card p-(--surface-p) shadow-xs transition-[border-color,box-shadow] duration-150 hover:border-brand/40 hover:shadow-sm sm:p-5"
          >
            <ExamplePreview slug={example.slug} />

            <div className="flex flex-1 flex-col gap-3 px-0.5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-muted-foreground text-xs">{example.kicker}</span>
                  <h2 className="font-semibold text-2xl tracking-tight transition-colors duration-150 group-hover:text-brand">
                    {example.title}
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border bg-background px-2.5 py-1 font-medium text-muted-foreground text-xs transition-colors duration-150 group-hover:border-brand/30 group-hover:bg-brand-soft group-hover:text-brand-soft-foreground">
                  <span>Open</span>
                  <ArrowRightIcon
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-150 ease-snappy group-hover:translate-x-0.5"
                  />
                </span>
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed">{example.description}</p>

              <ul className="grid gap-1.5 border-y py-3 text-xs">
                {example.highlights.map((line) => (
                  <li key={line} className="flex items-center gap-2 text-foreground">
                    <CheckCircle2Icon aria-hidden="true" className="size-3.5 shrink-0 text-brand" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-1.5 pt-0.5">
                {example.parts.map((part) => (
                  <span
                    key={part}
                    className="rounded-md border bg-background px-2 py-0.5 font-mono text-muted-foreground text-[11px]"
                  >
                    {part}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </section>

      <section
        aria-label="Design system guarantees"
        className="grid gap-4 rounded-2xl border bg-card p-(--surface-p) shadow-xs sm:grid-cols-2 sm:p-6 xl:grid-cols-4"
      >
        {GUARANTEES.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="grid size-7 place-items-center rounded-lg bg-brand-soft text-brand-soft-foreground">
                  <Icon aria-hidden="true" className="size-3.5" />
                </span>
                <h3 className="font-semibold text-sm tracking-tight">{item.title}</h3>
              </div>
              <p className="text-muted-foreground text-xs leading-relaxed">{item.detail}</p>
            </div>
          );
        })}
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card px-5 py-4 text-sm">
        <div className="flex items-center gap-2.5 text-muted-foreground">
          <SparklesIcon aria-hidden="true" className="size-4 shrink-0 text-brand" />
          <span>
            Want to inspect any primitive in isolation? Browse all live demos and copy-ready source
            files in the component catalog.
          </span>
        </div>
        <Link
          href="/components"
          className="inline-flex items-center gap-1.5 font-medium text-brand text-sm hover:underline"
        >
          <span>Explore components</span>
          <ArrowRightIcon aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </div>
  );
}
