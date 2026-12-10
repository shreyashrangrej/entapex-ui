"use client";

import {
  ArrowDownRightIcon,
  ArrowUpRightIcon,
  ChartColumnIcon,
  DownloadIcon,
  FileTextIcon,
  FlagIcon,
  GlobeIcon,
  SettingsIcon,
} from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/kit/avatar";
import { Button } from "@/components/kit/button";
import { SegmentedControl, SegmentedControlItem } from "@/components/kit/segmented-control";
import { toast } from "@/components/kit/toast";
import { cn } from "@/lib/utils";

type Range = "7d" | "30d" | "90d";

const DAYS: Record<Range, number> = { "7d": 7, "30d": 30, "90d": 90 };
const LAST_DAY = Date.UTC(2026, 11, 9);
const dayFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

// Fixed, made-up traffic: slow growth, a weekly dip at weekends and a gentle wave.
const ALL_DAYS = Array.from({ length: 90 }, (_, t) => {
  const weekend = t % 7 === 4 || t % 7 === 5 ? -420 : 0;
  return Math.round(1350 + t * 11 + weekend + 260 * Math.sin(t / 4.3) + 90 * Math.cos(t * 1.7));
});

const STATS: Record<
  Range,
  { label: string; value: string; delta: number; goodWhenDown?: boolean }[]
> = {
  "7d": [
    { label: "Pageviews", value: "33,912", delta: 6.1 },
    { label: "Bounce rate", value: "41%", delta: -2.3, goodWhenDown: true },
    { label: "Visit duration", value: "2m 48s", delta: 4.0 },
  ],
  "30d": [
    { label: "Pageviews", value: "141,207", delta: 12.4 },
    { label: "Bounce rate", value: "43%", delta: 1.2, goodWhenDown: true },
    { label: "Visit duration", value: "2m 36s", delta: -3.1 },
  ],
  "90d": [
    { label: "Pageviews", value: "396,540", delta: 28.9 },
    { label: "Bounce rate", value: "44%", delta: -0.8, goodWhenDown: true },
    { label: "Visit duration", value: "2m 31s", delta: 9.7 },
  ],
};
const VISITOR_DELTA: Record<Range, number> = { "7d": 8.3, "30d": 14.6, "90d": 31.2 };

const PAGES = [
  { label: "/", value: 9120 },
  { label: "/pricing", value: 4310 },
  { label: "/docs/getting-started", value: 3876 },
  { label: "/blog/postgres-at-scale", value: 2954 },
  { label: "/changelog", value: 1702 },
  { label: "/docs/api/webhooks", value: 1188 },
];
const SOURCES = [
  { label: "Google", value: 11840 },
  { label: "Direct", value: 6215 },
  { label: "github.com", value: 2930 },
  { label: "news.ycombinator.com", value: 2104 },
  { label: "Newsletter", value: 1386 },
  { label: "x.com", value: 742 },
];

const NAV = [
  { label: "Overview", icon: ChartColumnIcon },
  { label: "Pages", icon: FileTextIcon },
  { label: "Sources", icon: GlobeIcon },
  { label: "Goals", icon: FlagIcon },
  { label: "Settings", icon: SettingsIcon },
];

const number = new Intl.NumberFormat("en-US");

export function DashboardExample() {
  const [range, setRange] = useState<Range>("30d");
  const [section, setSection] = useState("Overview");
  const days = ALL_DAYS.slice(-DAYS[range]);
  const visitors = days.reduce((sum, value) => sum + value, 0);
  // Lists are 30-day figures; scale them to the chosen range.
  const scale = visitors / ALL_DAYS.slice(-30).reduce((sum, value) => sum + value, 0);

  return (
    <div className="flex min-h-[44rem]">
      <aside className="flex w-56 shrink-0 flex-col gap-6 border-r bg-muted/40 p-3 max-lg:hidden">
        <div className="flex items-center gap-2.5 px-2 pt-1">
          <span className="grid size-7 place-items-center rounded-lg bg-brand font-semibold text-brand-foreground text-xs">
            A
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-medium text-sm">acme.dev</span>
            <span className="text-muted-foreground text-xs">Pro plan</span>
          </span>
        </div>
        <nav aria-label="Analytics" className="flex flex-col gap-0.5">
          {NAV.map((item) => (
            <button
              key={item.label}
              type="button"
              aria-current={section === item.label ? "page" : undefined}
              onClick={() => setSection(item.label)}
              className="flex min-h-(--item-h) items-center gap-2.5 rounded-lg px-2 text-muted-foreground text-sm transition-colors duration-150 hover:bg-accent hover:text-foreground aria-[current=page]:bg-background aria-[current=page]:text-foreground aria-[current=page]:shadow-xs"
            >
              <item.icon aria-hidden="true" className="size-4" />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="mt-auto flex items-center gap-2.5 rounded-lg px-2 py-1.5">
          <Avatar className="size-7 text-[11px]">
            <AvatarFallback>MP</AvatarFallback>
          </Avatar>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-medium text-sm">Mira Patel</span>
            <span className="truncate text-muted-foreground text-xs">mira@acme.dev</span>
          </span>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col gap-6 p-4 sm:p-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-semibold text-2xl tracking-tight">{section}</h2>
            <p className="text-muted-foreground text-sm">
              acme.dev · last {DAYS[range]} days, to {dayFormat.format(LAST_DAY)}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <SegmentedControl
              aria-label="Date range"
              value={range}
              onValueChange={(value) => value && setRange(value as Range)}
            >
              <SegmentedControlItem value="7d" className="whitespace-nowrap">
                7 days
              </SegmentedControlItem>
              <SegmentedControlItem value="30d" className="whitespace-nowrap">
                30 days
              </SegmentedControlItem>
              <SegmentedControlItem value="90d" className="whitespace-nowrap">
                90 days
              </SegmentedControlItem>
            </SegmentedControl>
            <Button
              variant="outline"
              size="icon"
              aria-label="Export as CSV"
              onClick={() =>
                toast("Export started", { description: "We’ll email the CSV to mira@acme.dev." })
              }
            >
              <DownloadIcon aria-hidden="true" />
            </Button>
          </div>
        </header>

        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border lg:grid-cols-4">
          <Stat label="Visitors" value={number.format(visitors)} delta={VISITOR_DELTA[range]} />
          {STATS[range].map((stat) => (
            <Stat key={stat.label} {...stat} />
          ))}
        </dl>

        <VisitorsChart days={days} />

        <div className="grid gap-4 lg:grid-cols-2">
          <BarList title="Top pages" unit="Visitors" rows={PAGES} scale={scale} />
          <BarList title="Top sources" unit="Visitors" rows={SOURCES} scale={scale} />
        </div>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  delta,
  goodWhenDown,
}: {
  label: string;
  value: string;
  delta: number;
  goodWhenDown?: boolean;
}) {
  const good = goodWhenDown ? delta < 0 : delta > 0;
  const Arrow = delta > 0 ? ArrowUpRightIcon : ArrowDownRightIcon;
  return (
    <div className="flex flex-col gap-1 bg-card p-4">
      <dt className="text-muted-foreground text-sm">{label}</dt>
      <dd className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="font-semibold text-2xl tabular-nums tracking-tight">{value}</span>
        <span
          className={cn(
            "inline-flex items-center gap-0.5 text-xs tabular-nums",
            good ? "text-success" : "text-destructive",
          )}
        >
          <Arrow aria-hidden="true" className="size-3" />
          {Math.abs(delta).toFixed(1)}%
          <span className="sr-only">{delta > 0 ? "up" : "down"} on the previous period</span>
        </span>
      </dd>
    </div>
  );
}

function VisitorsChart({ days }: { days: number[] }) {
  const top = Math.ceil(Math.max(...days) / 1000) * 1000;
  const first = LAST_DAY - (days.length - 1) * 86_400_000;
  const label = (index: number) => dayFormat.format(first + index * 86_400_000);
  const ticks = [0, Math.floor((days.length - 1) / 2), days.length - 1];

  return (
    <section aria-labelledby="visitors-chart" className="rounded-xl border bg-card p-4 sm:p-5">
      <h3 id="visitors-chart" className="font-medium text-sm">
        Visitors per day
      </h3>
      <div className="mt-4 flex gap-3">
        <div
          aria-hidden="true"
          className="flex h-56 flex-col justify-between text-right text-faint text-xs tabular-nums"
        >
          <span>{number.format(top)}</span>
          <span>{number.format(top / 2)}</span>
          <span>0</span>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div
            role="img"
            aria-label={`Daily visitors from ${label(0)} to ${label(days.length - 1)}, between ${number.format(Math.min(...days))} and ${number.format(Math.max(...days))}.`}
            className={cn(
              "relative flex h-56 items-end border-b",
              days.length > 30 ? "gap-px" : days.length > 7 ? "gap-1" : "gap-3",
            )}
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 border-t border-dashed" />
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-1/2 border-t border-dashed"
            />
            {days.map((value, index) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: one bar per day, in order
                key={index}
                className="group relative flex h-full flex-1 items-end"
              >
                <div
                  className="w-full rounded-t-[3px] bg-brand/70 transition-[height,background-color] duration-300 ease-snappy group-hover:bg-brand"
                  style={{ height: `${(value / top) * 100}%` }}
                />
                <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border bg-popover px-2 py-1 text-popover-foreground text-xs tabular-nums opacity-0 shadow-sm transition-opacity duration-150 group-hover:opacity-100">
                  {label(index)} · {number.format(value)}
                </span>
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="flex justify-between text-faint text-xs">
            {ticks.map((index) => (
              <span key={index}>{label(index)}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BarList({
  title,
  unit,
  rows,
  scale,
}: {
  title: string;
  unit: string;
  rows: { label: string; value: number }[];
  scale: number;
}) {
  const max = rows[0].value;
  return (
    <section aria-label={title} className="rounded-xl border bg-card">
      <header className="flex items-center justify-between border-b px-4 py-3 text-sm">
        <h3 className="font-medium">{title}</h3>
        <span className="text-muted-foreground text-xs">{unit}</span>
      </header>
      <ul className="flex flex-col gap-1 p-2">
        {rows.map((row) => (
          <li
            key={row.label}
            className="relative flex min-h-(--item-h) items-center justify-between gap-4 px-2.5 text-sm"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 rounded-md bg-brand/10 transition-[width] duration-300 ease-snappy"
              style={{ width: `${(row.value / max) * 100}%` }}
            />
            <span className="relative truncate">{row.label}</span>
            <span className="relative text-muted-foreground tabular-nums">
              {number.format(Math.round(row.value * scale))}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
