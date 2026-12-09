"use client";

import {
  ActivityIcon,
  ArrowDownRightIcon,
  ArrowUpRightIcon,
  BarChart3Icon,
  BellIcon,
  Building2Icon,
  CheckIcon,
  ChevronsUpDownIcon,
  CopyIcon,
  CreditCardIcon,
  DollarSignIcon,
  DownloadIcon,
  EllipsisIcon,
  EyeIcon,
  EyeOffIcon,
  FileTextIcon,
  KeyRoundIcon,
  LayoutDashboardIcon,
  MenuIcon,
  PercentIcon,
  PlusIcon,
  RadioIcon,
  ReceiptIcon,
  RefreshCwIcon,
  RotateCcwIcon,
  SearchIcon,
  SendIcon,
  ShoppingBagIcon,
  UsersIcon,
  WebhookIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Avatar, AvatarFallback } from "@/components/kit/avatar";
import { Button, buttonStyles } from "@/components/kit/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandItemText,
  CommandList,
} from "@/components/kit/command";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/kit/dialog";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/kit/hover-card";
import { Field, FieldLabel, Input } from "@/components/kit/input";
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@/components/kit/menu";
import { Meter } from "@/components/kit/meter";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/kit/popover";
import { Progress } from "@/components/kit/progress";
import { ScrollArea } from "@/components/kit/scroll-area";
import { SegmentedControl, SegmentedControlItem } from "@/components/kit/segmented-control";
import { Separator } from "@/components/kit/separator";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/kit/tabs";
import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@/components/kit/timeline";
import { toast } from "@/components/kit/toast";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/kit/tooltip";
import { cn } from "@/lib/utils";
import {
  type ActivityEvent,
  type ApiKeyRecord,
  type BreakdownRow,
  type DashboardNavId,
  type DashboardNotification,
  INITIAL_ACTIVITY,
  INITIAL_API_KEYS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORDERS,
  INITIAL_WEBHOOKS,
  NAV_GROUPS,
  type OrderRow,
  type OrderStatus,
  PAYOUTS_DATA,
  PERIOD_DATA,
  TIME_RANGE_LABELS,
  type TimeRange,
  TOP_ACCOUNTS,
  type WebhookEndpoint,
  WORKSPACE_ENVS,
} from "./data";
import { OrderInspectorDrawer } from "./order-drawer";
import { KpiSparkline, RevenueChart } from "./revenue-chart";

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const NAV_ICONS: Record<DashboardNavId, typeof LayoutDashboardIcon> = {
  overview: LayoutDashboardIcon,
  analytics: BarChart3Icon,
  orders: ShoppingBagIcon,
  customers: UsersIcon,
  payouts: CreditCardIcon,
  webhooks: WebhookIcon,
  "api-keys": KeyRoundIcon,
};

const KPI_ICONS = {
  revenue: DollarSignIcon,
  orders: ShoppingBagIcon,
  conversion: PercentIcon,
  aov: ReceiptIcon,
} as const;

const STATUS_BADGE: Record<OrderStatus, { pill: string; dot: string }> = {
  Paid: { pill: "bg-success-soft text-success-foreground", dot: "bg-success" },
  Processing: { pill: "bg-brand-soft text-brand-soft-foreground", dot: "bg-brand" },
  Pending: { pill: "bg-muted text-muted-foreground", dot: "bg-faint" },
  Refunded: { pill: "bg-destructive/10 text-destructive", dot: "bg-destructive" },
};

const ORDER_FILTERS: readonly { value: "all" | OrderStatus; label: string }[] = [
  { value: "all", label: "All" },
  { value: "Paid", label: "Paid" },
  { value: "Processing", label: "Processing" },
  { value: "Pending", label: "Pending" },
  { value: "Refunded", label: "Refunded" },
];

const iconButton = buttonStyles({
  variant: "ghost",
  size: "icon",
  className: "text-muted-foreground hover:text-foreground",
});

function BreakdownList({ rows }: { rows: readonly BreakdownRow[] }) {
  return (
    <ul className="flex flex-col gap-3.5">
      {rows.map((row) => (
        <li key={row.id} className="flex flex-col gap-1.5">
          <Progress label={row.name} value={row.share} />
          <div className="flex items-center justify-between text-muted-foreground text-xs tabular-nums">
            <span>{row.orders.toLocaleString("en-US")} orders</span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] text-success-foreground">{row.delta}</span>
              <span className="font-medium text-foreground">{row.revenue}</span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function DashboardScreen() {
  const [envId, setEnvId] = useState<string>(WORKSPACE_ENVS[0].id);
  const [range, setRange] = useState<TimeRange>("30d");
  const [chartMetric, setChartMetric] = useState<"revenue" | "orders">("revenue");
  const [breakdownTab, setBreakdownTab] = useState<"channels" | "methods" | "regions">("channels");
  const [activeNav, setActiveNav] = useState<DashboardNavId>("overview");

  const [orders, setOrders] = useState<OrderRow[]>(() => [...INITIAL_ORDERS]);
  const [orderQuery, setOrderQuery] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState<"all" | OrderStatus>("all");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const [activity, setActivity] = useState<ActivityEvent[]>(() => [...INITIAL_ACTIVITY]);
  const [notifications, setNotifications] = useState<DashboardNotification[]>(() => [
    ...INITIAL_NOTIFICATIONS,
  ]);
  const [webhooks, setWebhooks] = useState<WebhookEndpoint[]>(() => [...INITIAL_WEBHOOKS]);
  const [apiKeys, setApiKeys] = useState<ApiKeyRecord[]>(() => [...INITIAL_API_KEYS]);
  const [revealedKeyIds, setRevealedKeyIds] = useState<Set<string>>(() => new Set());
  const [customerQuery, setCustomerQuery] = useState("");

  const [commandOpen, setCommandOpen] = useState(false);
  const [newKeyDialogOpen, setNewKeyDialogOpen] = useState(false);
  const [newKeyName, setNewKeyName] = useState("");
  const [newKeyScope, setNewKeyScope] = useState("orders:read, payouts:read");

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((open) => !open);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const env = WORKSPACE_ENVS.find((w) => w.id === envId) ?? WORKSPACE_ENVS[0];
  const period = PERIOD_DATA[range];
  const unreadCount = notifications.filter((n) => n.unread).length;
  const openOrdersCount = orders.filter(
    (o) => o.status === "Processing" || o.status === "Pending",
  ).length;
  const inspectedOrder = orders.find((o) => o.id === selectedOrderId) ?? null;

  const filteredOrders = orders.filter((order) => {
    if (orderStatusFilter !== "all" && order.status !== orderStatusFilter) return false;
    const q = orderQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      order.id.toLowerCase().includes(q) ||
      order.customer.toLowerCase().includes(q) ||
      order.company.toLowerCase().includes(q) ||
      order.plan.toLowerCase().includes(q)
    );
  });

  const filteredAccounts = TOP_ACCOUNTS.filter((acc) => {
    const q = customerQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      acc.name.toLowerCase().includes(q) ||
      acc.contact.toLowerCase().includes(q) ||
      acc.region.toLowerCase().includes(q)
    );
  });

  async function handleExport() {
    await wait(650);
    toast("CSV exported", {
      description: `Saved ${env.slug}-${activeNav}-${range}.csv (${TIME_RANGE_LABELS[range]}).`,
    });
  }

  function handleOrderAction(order: OrderRow, action: "copy" | "receipt" | "mark-paid" | "refund") {
    if (action === "copy") {
      toast("Order ID copied", { description: `${order.id} copied to clipboard.` });
      return;
    }
    if (action === "receipt") {
      toast("Receipt ready", { description: `Downloaded PDF receipt for ${order.id}.` });
      return;
    }
    if (action === "mark-paid") {
      setOrders((prev) =>
        prev.map((row) => (row.id === order.id ? { ...row, status: "Paid" } : row)),
      );
      setActivity((prev) => [
        {
          id: `evt-${Date.now()}`,
          title: `Order ${order.id} marked Paid`,
          time: "Just now",
          dateTime: "2026-12-09T12:00",
          description: `${order.customer} (${order.amount}) settled manually.`,
          badge: "Paid",
          status: "complete",
        },
        ...prev.slice(0, 4),
      ]);
      toast("Order updated", { description: `${order.id} marked as Paid.` });
      return;
    }
    if (action === "refund") {
      setOrders((prev) =>
        prev.map((row) => (row.id === order.id ? { ...row, status: "Refunded" } : row)),
      );
      setActivity((prev) => [
        {
          id: `evt-${Date.now()}`,
          title: `Refund issued for ${order.id}`,
          time: "Just now",
          dateTime: "2026-12-09T12:00",
          description: `Returned ${order.amount} to ${order.customer}.`,
          badge: "Refunded",
          status: "complete",
        },
        ...prev.slice(0, 4),
      ]);
      toast("Refund issued", {
        description: `${order.amount} refunded to ${order.customer}.`,
      });
    }
  }

  async function handleTestWebhook(endpoint: WebhookEndpoint) {
    await wait(550);
    setWebhooks((prev) =>
      prev.map((w) =>
        w.id === endpoint.id
          ? { ...w, status: "Healthy", avgLatency: "38 ms", lastDelivery: "Just now" }
          : w,
      ),
    );
    toast("Test webhook delivered", {
      description: `${endpoint.url} responded 200 OK in 38 ms.`,
    });
  }

  function handleCreateApiKey(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const label = newKeyName.trim();
    if (!label) return;
    const rand = Math.random().toString(16).slice(2, 6);
    const created: ApiKeyRecord = {
      id: `key-${Date.now()}`,
      name: label,
      prefix: env.mode === "Sandbox" ? "sk_test_" : "sk_live_",
      masked: `${env.mode === "Sandbox" ? "sk_test_" : "sk_live_"}${rand}••••••••••••8f2d`,
      secret: `${env.mode === "Sandbox" ? "sk_test_" : "sk_live_"}${rand}a73d1e48902cb8f2d`,
      scope: newKeyScope.trim() || "orders:read",
      lastUsed: "Never",
      created: "Dec 09, 2026",
    };
    setApiKeys((prev) => [created, ...prev]);
    setNewKeyName("");
    setNewKeyDialogOpen(false);
    toast("API key created", { description: `Generated ${created.name} (${created.prefix}…).` });
  }

  function toggleRevealKey(id: string) {
    setRevealedKeyIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const activeNavLabel =
    NAV_GROUPS.flatMap((g) => g.items).find((item) => item.id === activeNav)?.label ?? "Overview";

  function renderOrdersCard(title: string, subtitle: string) {
    return (
      <div className="flex min-w-0 flex-col overflow-hidden rounded-xl border bg-card shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b p-(--surface-p)">
          <div className="flex flex-col gap-0.5">
            <h3 className="font-semibold text-base tracking-tight">{title}</h3>
            <p className="text-muted-foreground text-xs tabular-nums">{subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative w-full sm:w-52">
              <SearchIcon
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-faint"
              />
              <Input
                aria-label="Filter orders"
                placeholder="Search order or customer…"
                value={orderQuery}
                onValueChange={setOrderQuery}
                className="h-8 pl-8 text-xs"
              />
            </div>
            <div className="flex flex-wrap items-center gap-1 rounded-lg border bg-background p-0.5">
              {ORDER_FILTERS.map((opt) => {
                const active = orderStatusFilter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setOrderStatusFilter(opt.value)}
                    className={cn(
                      "rounded-md px-2 py-1 font-medium text-xs transition-colors duration-150",
                      active
                        ? "bg-card text-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <ScrollArea label="Recent orders table" className="w-full">
          <table className="w-full min-w-[62rem] table-fixed border-collapse text-sm">
            <thead className="border-b bg-muted/40 text-left text-muted-foreground text-xs">
              <tr>
                <th scope="col" className="w-28 px-4 py-2.5 font-medium">
                  Order
                </th>
                <th scope="col" className="px-4 py-2.5 font-medium">
                  Customer
                </th>
                <th scope="col" className="w-44 px-4 py-2.5 font-medium">
                  Item & method
                </th>
                <th scope="col" className="w-28 px-4 py-2.5 font-medium">
                  Status
                </th>
                <th scope="col" className="w-32 px-4 py-2.5 font-medium">
                  Date
                </th>
                <th scope="col" className="w-28 px-4 py-2.5 text-right font-medium">
                  Amount
                </th>
                <th scope="col" className="w-14 px-3 py-2.5 text-right font-medium">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-10 text-center text-muted-foreground text-xs">
                    No orders match your filter.{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setOrderQuery("");
                        setOrderStatusFilter("all");
                      }}
                      className="font-medium text-brand hover:underline"
                    >
                      Reset filters
                    </button>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="transition-colors duration-150 hover:bg-accent/50">
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => setSelectedOrderId(order.id)}
                        className="font-mono font-medium text-brand text-xs tabular-nums hover:underline"
                      >
                        {order.id}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => setSelectedOrderId(order.id)}
                        className="flex min-w-0 items-center gap-2.5 text-left"
                      >
                        <Avatar className="size-7 ring-0">
                          <AvatarFallback className="text-[11px]">{order.initials}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="truncate font-medium text-sm leading-tight">
                            {order.customer}
                          </p>
                          <p className="truncate text-muted-foreground text-xs">{order.email}</p>
                        </div>
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <p className="truncate font-medium text-xs">{order.plan}</p>
                      <p className="truncate font-mono text-[11px] text-muted-foreground">
                        {order.paymentMethod}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-medium text-xs",
                          STATUS_BADGE[order.status].pill,
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn("size-1.5 rounded-full", STATUS_BADGE[order.status].dot)}
                        />
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs tabular-nums">
                      {order.date}
                    </td>
                    <td className="px-4 py-3 text-right font-medium tabular-nums">
                      {order.amount}
                    </td>
                    <td className="px-3 py-2 text-right">
                      <Menu
                        onAction={(value) => {
                          if (value === "inspect") {
                            setSelectedOrderId(order.id);
                            return;
                          }
                          if (
                            value === "copy" ||
                            value === "receipt" ||
                            value === "mark-paid" ||
                            value === "refund"
                          ) {
                            handleOrderAction(order, value);
                          }
                        }}
                      >
                        <MenuTrigger
                          aria-label={`Actions for order ${order.id}`}
                          className={iconButton}
                        >
                          <EllipsisIcon aria-hidden="true" />
                        </MenuTrigger>
                        <MenuContent align="end">
                          <MenuItem value="inspect">
                            <EyeIcon aria-hidden="true" />
                            Inspect settlement
                          </MenuItem>
                          <MenuItem value="copy">
                            <CopyIcon aria-hidden="true" />
                            Copy order ID
                          </MenuItem>
                          <MenuItem value="receipt">
                            <FileTextIcon aria-hidden="true" />
                            Download receipt
                          </MenuItem>
                          {order.status !== "Paid" && (
                            <MenuItem value="mark-paid">
                              <CheckIcon aria-hidden="true" />
                              Mark as paid
                            </MenuItem>
                          )}
                          <MenuSeparator />
                          <MenuItem
                            value="refund"
                            disabled={order.status === "Refunded"}
                            className="text-destructive [&_svg]:text-destructive"
                          >
                            <RotateCcwIcon aria-hidden="true" />
                            Issue refund
                          </MenuItem>
                        </MenuContent>
                      </Menu>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </ScrollArea>
      </div>
    );
  }

  return (
    <div className="grid min-h-[48rem] lg:grid-cols-[15.5rem_minmax(0,1fr)]">
      <aside aria-label="Kestrel navigation" className="hidden flex-col border-r bg-card lg:flex">
        <div className="border-b p-3">
          <Menu
            onAction={(value) => {
              const target = WORKSPACE_ENVS.find((w) => w.id === value);
              if (target) {
                setEnvId(target.id);
                toast(`Switched to ${target.name}`, {
                  description: `${target.region} · ${target.mode} mode`,
                });
              }
            }}
          >
            <MenuTrigger className="flex w-full items-center gap-2.5 rounded-lg p-1.5 text-left transition-colors duration-150 hover:bg-accent">
              <span
                aria-hidden="true"
                className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand font-heading font-semibold text-brand-foreground text-sm"
              >
                K
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <p className="truncate font-semibold text-sm leading-tight">{env.name}</p>
                  <span
                    className={cn(
                      "rounded px-1 py-px font-mono text-[10px]",
                      env.mode === "Live"
                        ? "bg-success-soft text-success-foreground"
                        : "bg-brand-soft text-brand-soft-foreground",
                    )}
                  >
                    {env.mode}
                  </span>
                </div>
                <p className="truncate font-mono text-muted-foreground text-xs">{env.slug}</p>
              </div>
              <ChevronsUpDownIcon aria-hidden="true" className="size-3.5 shrink-0 text-faint" />
            </MenuTrigger>
            <MenuContent align="start" className="w-56">
              {WORKSPACE_ENVS.map((workspace) => (
                <MenuItem key={workspace.id} value={workspace.id}>
                  <Building2Icon aria-hidden="true" />
                  <span className="flex-1 truncate">{workspace.name}</span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {workspace.mode}
                  </span>
                </MenuItem>
              ))}
            </MenuContent>
          </Menu>
        </div>

        <div className="px-3 pt-3">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="flex h-8 w-full items-center gap-2 rounded-lg border bg-background px-2.5 text-muted-foreground text-xs transition-colors duration-150 hover:border-faint/60 hover:text-foreground"
          >
            <SearchIcon aria-hidden="true" className="size-3.5 shrink-0 text-faint" />
            <span className="flex-1 truncate text-left">Quick jump…</span>
            <kbd className="rounded border bg-card px-1 py-px font-mono text-[10px] text-faint">
              ⌘K
            </kbd>
          </button>
        </div>

        <nav aria-label="Workspace sections" className="flex flex-1 flex-col gap-5 p-3">
          {NAV_GROUPS.map((group) => (
            <div key={group.title} className="flex flex-col gap-1">
              <p className="px-2.5 pb-1 font-medium text-faint text-xs">{group.title}</p>
              {group.items.map((item) => {
                const Icon = NAV_ICONS[item.id] ?? ActivityIcon;
                const active = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={active ? "page" : undefined}
                    onClick={() => setActiveNav(item.id)}
                    className={cn(
                      "flex min-h-(--item-h) w-full items-center gap-2.5 rounded-lg px-2.5 text-left font-medium text-sm transition-colors duration-150",
                      active
                        ? "bg-brand-soft text-brand-soft-foreground"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground",
                    )}
                  >
                    <Icon aria-hidden="true" className="size-4 shrink-0" />
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.id === "orders" && openOrdersCount > 0 && (
                      <span className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground tabular-nums">
                        {openOrdersCount}
                      </span>
                    )}
                    {item.id === "webhooks" && (
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="px-3 pb-3">
          <div className="flex flex-col gap-2.5 rounded-xl border bg-background p-3">
            <Meter label="Monthly volume" value={68} max={100} className="gap-1.5 text-xs" />
            <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground tabular-nums">
              <span>Next payout</span>
              <span className="font-medium text-foreground">$18,420</span>
            </div>
          </div>
        </div>

        <Separator />
        <div className="flex items-center gap-2.5 p-3">
          <Avatar className="size-8 ring-0">
            <AvatarFallback className="bg-brand-soft font-semibold text-brand-soft-foreground text-xs">
              NB
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium text-sm leading-tight">Nadia Benali</p>
            <p className="truncate text-muted-foreground text-xs">ops@kestrel.app</p>
          </div>
          <span
            title="Online"
            className="size-2 shrink-0 rounded-full bg-success"
            aria-hidden="true"
          />
        </div>
      </aside>

      <div className="flex min-w-0 flex-col bg-background">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-card px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="lg:hidden">
              <Menu
                onAction={(value) => {
                  const found = NAV_GROUPS.flatMap((g) => g.items).find((i) => i.id === value);
                  if (found) setActiveNav(found.id);
                }}
              >
                <MenuTrigger
                  aria-label="Open workspace navigation"
                  className={buttonStyles({ variant: "outline", size: "icon" })}
                >
                  <MenuIcon aria-hidden="true" />
                </MenuTrigger>
                <MenuContent align="start">
                  {NAV_GROUPS[0].items.map((item) => (
                    <MenuItem key={item.id} value={item.id}>
                      {item.label}
                    </MenuItem>
                  ))}
                  <MenuSeparator />
                  {NAV_GROUPS[1].items.map((item) => (
                    <MenuItem key={item.id} value={item.id}>
                      {item.label}
                    </MenuItem>
                  ))}
                </MenuContent>
              </Menu>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="truncate font-semibold text-lg tracking-tight">{activeNavLabel}</h2>
                <span className="hidden items-center gap-1 rounded-full border bg-background px-2 py-0.5 font-mono text-[11px] text-success-foreground sm:inline-flex">
                  <span className="size-1.5 rounded-full bg-success" />
                  <span>{env.mode}</span>
                </span>
              </div>
              <p className="truncate font-mono text-muted-foreground text-xs">
                {env.slug} · {env.region} · Updated Dec 09, 2026
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Popover>
              <PopoverTrigger
                aria-label="View notifications"
                className={buttonStyles({
                  variant: "outline",
                  size: "icon",
                  className: "relative",
                })}
              >
                <BellIcon aria-hidden="true" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-brand" />
                )}
              </PopoverTrigger>
              <PopoverContent align="end" className="w-80">
                <div className="flex items-center justify-between gap-2">
                  <PopoverTitle>Operations feed</PopoverTitle>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
                      }
                      className="font-medium text-brand text-xs hover:underline"
                    >
                      Mark all read
                    </button>
                  )}
                </div>
                <PopoverDescription>
                  Live settlement and webhook notifications for {env.slug}.
                </PopoverDescription>
                <div className="flex flex-col divide-y rounded-lg border bg-background">
                  {notifications.map((item) => (
                    <div key={item.id} className="flex items-start gap-2.5 p-2.5 text-xs">
                      <span
                        className={cn(
                          "mt-1.5 size-1.5 shrink-0 rounded-full",
                          item.unread ? "bg-brand" : "bg-faint/40",
                        )}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="truncate font-medium text-foreground">{item.title}</span>
                          <span className="shrink-0 font-mono text-[10px] text-faint">
                            {item.time}
                          </span>
                        </div>
                        <p className="mt-0.5 text-muted-foreground">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </PopoverContent>
            </Popover>

            <Tooltip>
              <TooltipTrigger
                aria-label="Refresh metrics"
                className={buttonStyles({ variant: "outline", size: "icon" })}
                onClick={() =>
                  toast("Metrics synced", {
                    description: `All ${env.slug} ledger totals match the Dec 09 settlement.`,
                  })
                }
              >
                <RefreshCwIcon aria-hidden="true" />
              </TooltipTrigger>
              <TooltipContent>Refresh metrics</TooltipContent>
            </Tooltip>

            <Button onClick={handleExport} pendingAnnouncement="Exporting CSV" className="min-w-32">
              <DownloadIcon aria-hidden="true" className="group-data-pending/button:hidden" />
              <span>Export CSV</span>
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-5 p-(--surface-p) sm:p-6">
          {(activeNav === "overview" || activeNav === "analytics") && (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {period.kpis.map((kpi) => {
                  const Icon = KPI_ICONS[kpi.id];
                  return (
                    <div
                      key={kpi.id}
                      className="flex flex-col gap-3 rounded-xl border bg-card p-(--surface-p) shadow-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-muted-foreground text-xs">
                          {kpi.label}
                        </span>
                        <span className="grid size-7 place-items-center rounded-lg bg-muted text-muted-foreground">
                          <Icon aria-hidden="true" className="size-3.5" />
                        </span>
                      </div>

                      <div className="flex items-end justify-between gap-3">
                        <p className="font-heading font-semibold text-2xl tracking-tight tabular-nums">
                          {kpi.value}
                        </p>
                        <KpiSparkline values={kpi.sparkline} positive={kpi.positive} />
                      </div>

                      <div className="flex flex-col gap-1.5 border-t pt-2.5 text-xs">
                        <div className="flex items-center gap-2">
                          <span
                            className={cn(
                              "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 font-medium tabular-nums",
                              kpi.positive
                                ? "bg-success-soft text-success-foreground"
                                : "bg-destructive/10 text-destructive",
                            )}
                          >
                            {kpi.positive ? (
                              <ArrowUpRightIcon aria-hidden="true" className="size-3" />
                            ) : (
                              <ArrowDownRightIcon aria-hidden="true" className="size-3" />
                            )}
                            {kpi.delta}
                          </span>
                          <span className="truncate text-muted-foreground">{kpi.comparison}</span>
                        </div>
                        <p className="truncate font-mono text-[11px] text-muted-foreground tabular-nums">
                          {kpi.secondary}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
                <div className="flex min-w-0 flex-col gap-4 rounded-xl border bg-card p-(--surface-p) shadow-xs">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex flex-col gap-0.5">
                      <h3 className="font-semibold text-base tracking-tight">
                        {chartMetric === "revenue" ? "Gross revenue" : "Paid orders"}
                      </h3>
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="font-heading font-semibold text-2xl tracking-tight tabular-nums">
                          {chartMetric === "revenue" ? period.summaryTotal : period.kpis[1].value}
                        </span>
                        <span className="text-muted-foreground text-xs tabular-nums">
                          {chartMetric === "revenue"
                            ? period.summaryDelta
                            : `${period.kpis[1].delta} ${period.kpis[1].comparison}`}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <SegmentedControl
                        aria-label="Chart metric"
                        value={chartMetric}
                        onValueChange={(next) => {
                          if (next === "revenue" || next === "orders") setChartMetric(next);
                        }}
                      >
                        <SegmentedControlItem value="revenue">Revenue</SegmentedControlItem>
                        <SegmentedControlItem value="orders">Orders</SegmentedControlItem>
                      </SegmentedControl>
                      <SegmentedControl
                        aria-label="Revenue time range"
                        value={range}
                        onValueChange={(next) => {
                          if (next === "7d" || next === "30d" || next === "90d") setRange(next);
                        }}
                      >
                        <SegmentedControlItem value="7d">7d</SegmentedControlItem>
                        <SegmentedControlItem value="30d">30d</SegmentedControlItem>
                        <SegmentedControlItem value="90d">90d</SegmentedControlItem>
                      </SegmentedControl>
                    </div>
                  </div>

                  <RevenueChart
                    series={period.series}
                    metric={chartMetric}
                    yMax={chartMetric === "orders" ? period.ordersMax : period.yMax}
                    yTicks={chartMetric === "orders" ? period.ordersTicks : period.yTicks}
                    periodLabel={period.periodLabel}
                    priorTotal={period.priorTotal}
                    dailyAvg={period.dailyAvg}
                    peakLabel={period.peakLabel}
                    peakValue={period.peakValue}
                    netMargin={period.netMargin}
                  />
                </div>

                <div className="flex min-w-0 flex-col justify-between gap-4 rounded-xl border bg-card p-(--surface-p) shadow-xs">
                  <Tabs
                    value={breakdownTab}
                    onValueChange={(next) => {
                      if (next === "channels" || next === "methods" || next === "regions") {
                        setBreakdownTab(next);
                      }
                    }}
                    className="gap-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-col gap-0.5">
                        <h3 className="font-semibold text-base tracking-tight">Revenue mix</h3>
                        <p className="text-muted-foreground text-xs">
                          Share of gross volume ({TIME_RANGE_LABELS[range]})
                        </p>
                      </div>
                      <TabsList aria-label="Revenue breakdown">
                        <TabsTab value="channels" className="px-2.5 text-xs">
                          Channels
                        </TabsTab>
                        <TabsTab value="methods" className="px-2.5 text-xs">
                          Methods
                        </TabsTab>
                        <TabsTab value="regions" className="px-2.5 text-xs">
                          Regions
                        </TabsTab>
                      </TabsList>
                    </div>

                    <div className="grid">
                      <TabsPanel value="channels" className="col-start-1 row-start-1 pt-0">
                        <BreakdownList rows={period.channels} />
                      </TabsPanel>
                      <TabsPanel value="methods" className="col-start-1 row-start-1 pt-0">
                        <BreakdownList rows={period.methods} />
                      </TabsPanel>
                      <TabsPanel value="regions" className="col-start-1 row-start-1 pt-0">
                        <BreakdownList rows={period.regions} />
                      </TabsPanel>
                    </div>
                  </Tabs>

                  <div className="flex items-center justify-between gap-2 rounded-lg border bg-background px-3 py-2 text-xs">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="size-2 shrink-0 rounded-full bg-success" />
                      <span className="truncate text-muted-foreground">
                        SEPA payout · Deutsche Bank ••4821
                      </span>
                    </div>
                    <span className="shrink-0 font-mono font-medium text-foreground tabular-nums">
                      Dec 11 · $18,420
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeNav === "analytics" && (
            <div className="rounded-xl border bg-card p-(--surface-p) shadow-xs">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-base tracking-tight">
                    Checkout conversion funnel
                  </h3>
                  <p className="text-muted-foreground text-xs">
                    End-to-end payment flow for {TIME_RANGE_LABELS[range]}
                  </p>
                </div>
                <span className="rounded-md bg-brand-soft px-2 py-0.5 font-mono text-brand-soft-foreground text-xs tabular-nums">
                  3DS2 pass rate 96.1%
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {period.funnel.map((stage) => (
                  <div
                    key={stage.id}
                    className="flex flex-col gap-2.5 rounded-xl border bg-background p-3.5"
                  >
                    <span className="font-medium text-muted-foreground text-xs">{stage.label}</span>
                    <span className="font-heading font-semibold text-2xl tabular-nums">
                      {stage.count}
                    </span>
                    <Progress value={stage.rate} />
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {stage.dropoff}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeNav === "overview" && (
            <>
              <div className="grid gap-5 xl:grid-cols-2">
                <div className="flex min-w-0 flex-col gap-4 rounded-xl border bg-card p-(--surface-p) shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-base tracking-tight">
                        Live settlement activity
                      </h3>
                      <p className="text-muted-foreground text-xs">
                        Real-time ledger events and webhook deliveries
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const nowEvent: ActivityEvent = {
                          id: `evt-${Date.now()}`,
                          title: "Webhook charge.captured delivered",
                          time: "Just now",
                          dateTime: "2026-12-09T12:04",
                          description: "ledger.kestrel.app acknowledged in 21 ms (200 OK).",
                          badge: "200 OK",
                          status: "complete",
                        };
                        setActivity((prev) => [nowEvent, ...prev.slice(0, 4)]);
                        toast("Event simulated", {
                          description: "Delivered charge.captured to ledger.kestrel.app.",
                        });
                      }}
                    >
                      <RadioIcon aria-hidden="true" />
                      <span>Simulate event</span>
                    </Button>
                  </div>

                  <Timeline aria-label="Settlement activity feed">
                    {activity.map((event) => (
                      <TimelineItem key={event.id} status={event.status} className="pb-5 last:pb-0">
                        <TimelineMarker>
                          {event.status === "complete" && <CheckIcon aria-hidden="true" />}
                        </TimelineMarker>
                        <TimelineConnector />
                        <TimelineTitle className="flex flex-wrap items-center gap-2">
                          <span>{event.title}</span>
                          <span className="rounded bg-muted px-1.5 py-px font-mono text-[10px] text-muted-foreground">
                            {event.badge}
                          </span>
                        </TimelineTitle>
                        <TimelineTime dateTime={event.dateTime}>{event.time}</TimelineTime>
                        <TimelineDescription className="text-xs">
                          {event.description}
                        </TimelineDescription>
                      </TimelineItem>
                    ))}
                  </Timeline>
                </div>

                <div className="flex min-w-0 flex-col gap-4 rounded-xl border bg-card p-(--surface-p) shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-base tracking-tight">Top accounts</h3>
                      <p className="text-muted-foreground text-xs">
                        Hover any merchant for LTV and renewal details
                      </p>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => setActiveNav("customers")}>
                      View all
                    </Button>
                  </div>

                  <ul className="flex flex-col divide-y">
                    {TOP_ACCOUNTS.map((acc) => (
                      <li
                        key={acc.id}
                        className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <Avatar className="size-8 ring-0">
                            <AvatarFallback className="text-xs">{acc.initials}</AvatarFallback>
                          </Avatar>
                          <div className="min-w-0">
                            <HoverCard>
                              <HoverCardTrigger
                                href="#account-preview"
                                onClick={(e) => {
                                  e.preventDefault();
                                  setActiveNav("customers");
                                }}
                                className="block truncate text-foreground text-sm hover:text-brand"
                              >
                                {acc.name}
                              </HoverCardTrigger>
                              <HoverCardContent align="start">
                                <div className="flex flex-col gap-3">
                                  <div className="flex items-center gap-2.5">
                                    <Avatar className="size-9 ring-0">
                                      <AvatarFallback className="bg-brand-soft text-brand-soft-foreground text-xs">
                                        {acc.initials}
                                      </AvatarFallback>
                                    </Avatar>
                                    <div className="min-w-0">
                                      <p className="truncate font-semibold text-sm">{acc.name}</p>
                                      <p className="truncate text-muted-foreground text-xs">
                                        {acc.contact} · {acc.region}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="grid grid-cols-2 gap-2 rounded-lg border bg-background p-2.5 text-xs">
                                    <div>
                                      <p className="text-muted-foreground">Lifetime value</p>
                                      <p className="font-mono font-semibold tabular-nums">
                                        {acc.ltv}
                                      </p>
                                    </div>
                                    <div>
                                      <p className="text-muted-foreground">Renewal</p>
                                      <p className="font-mono font-medium">{acc.renewal}</p>
                                    </div>
                                  </div>
                                  <Meter
                                    label="Account health"
                                    value={acc.health}
                                    max={100}
                                    className="gap-1 text-xs"
                                  />
                                </div>
                              </HoverCardContent>
                            </HoverCard>
                            <p className="truncate text-muted-foreground text-xs">
                              {acc.plan} · {acc.seatsUsed}/{acc.seatsTotal} seats
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="hidden w-20 sm:block">
                            <Progress value={Math.round((acc.seatsUsed / acc.seatsTotal) * 100)} />
                          </div>
                          <span className="min-w-16 text-right font-mono font-semibold text-sm tabular-nums">
                            {acc.mrr}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {renderOrdersCard(
                "Recent orders",
                `Latest ${orders.length} ledger settlements — click any row to inspect`,
              )}
            </>
          )}

          {activeNav === "orders" &&
            renderOrdersCard(
              "All ledger orders",
              `${filteredOrders.length} matching settlements across ${env.slug}`,
            )}

          {activeNav === "customers" && (
            <div className="flex flex-col gap-4 rounded-xl border bg-card p-(--surface-p) shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-base tracking-tight">Enterprise directory</h3>
                  <p className="text-muted-foreground text-xs">
                    {filteredAccounts.length} active merchant accounts in {env.slug}
                  </p>
                </div>
                <div className="relative w-full sm:w-64">
                  <SearchIcon
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-faint"
                  />
                  <Input
                    aria-label="Search customers"
                    placeholder="Filter by company, contact, city…"
                    value={customerQuery}
                    onValueChange={setCustomerQuery}
                    className="h-9 pl-8 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-3.5 md:grid-cols-2">
                {filteredAccounts.map((acc) => (
                  <div
                    key={acc.id}
                    className="flex flex-col gap-3 rounded-xl border bg-background p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <Avatar className="size-9 ring-0">
                          <AvatarFallback className="bg-brand-soft text-brand-soft-foreground text-xs">
                            {acc.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-sm">{acc.name}</p>
                          <p className="truncate text-muted-foreground text-xs">
                            {acc.contact} · {acc.email}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-md border bg-card px-2 py-0.5 font-mono text-xs">
                        {acc.plan}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 rounded-lg border bg-card p-2.5 text-xs">
                      <div>
                        <p className="text-muted-foreground">MRR</p>
                        <p className="font-mono font-semibold tabular-nums">{acc.mrr}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">LTV</p>
                        <p className="font-mono font-semibold tabular-nums">{acc.ltv}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Region</p>
                        <p className="truncate font-medium">{acc.region}</p>
                      </div>
                    </div>

                    <Meter
                      label={`Seat utilization (${acc.seatsUsed}/${acc.seatsTotal})`}
                      value={Math.round((acc.seatsUsed / acc.seatsTotal) * 100)}
                      max={100}
                      className="gap-1.5 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeNav === "payouts" && (
            <div className="flex flex-col gap-5">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="flex flex-col gap-1.5 rounded-xl border bg-card p-(--surface-p) shadow-xs">
                  <span className="text-muted-foreground text-xs">Next scheduled payout</span>
                  <span className="font-heading font-semibold text-2xl tabular-nums">
                    $18,420.00
                  </span>
                  <span className="font-mono text-success-foreground text-xs">
                    Arrives Dec 11 · SEPA Instant
                  </span>
                </div>
                <div className="flex flex-col gap-1.5 rounded-xl border bg-card p-(--surface-p) shadow-xs">
                  <span className="text-muted-foreground text-xs">In transit</span>
                  <span className="font-heading font-semibold text-2xl tabular-nums">
                    $14,934.00
                  </span>
                  <span className="font-mono text-muted-foreground text-xs">
                    Deutsche Bank · DE89 ••4821
                  </span>
                </div>
                <div className="flex flex-col justify-between gap-2 rounded-xl border bg-card p-(--surface-p) shadow-xs">
                  <Meter
                    label="Rolling reserve"
                    value={2400}
                    max={10000}
                    format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
                    className="gap-1.5 text-xs"
                  />
                  <span className="text-muted-foreground text-xs">
                    2.8% reserve ratio · Healthy standing
                  </span>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border bg-card shadow-xs">
                <div className="border-b p-(--surface-p)">
                  <h3 className="font-semibold text-base tracking-tight">
                    Bank settlement history
                  </h3>
                </div>
                <ScrollArea label="Payout history table" className="w-full">
                  <table className="w-full min-w-[48rem] table-fixed border-collapse text-sm">
                    <thead className="border-b bg-muted/40 text-left text-muted-foreground text-xs">
                      <tr>
                        <th className="w-28 px-4 py-2.5 font-medium">Payout</th>
                        <th className="px-4 py-2.5 font-medium">Destination</th>
                        <th className="w-28 px-4 py-2.5 font-medium">Rail</th>
                        <th className="w-28 px-4 py-2.5 font-medium">Status</th>
                        <th className="w-28 px-4 py-2.5 font-medium">Arrival</th>
                        <th className="w-28 px-4 py-2.5 text-right font-medium">Net</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {PAYOUTS_DATA.map((po) => (
                        <tr key={po.id} className="hover:bg-accent/50">
                          <td className="px-4 py-3 font-mono text-xs tabular-nums">{po.id}</td>
                          <td className="truncate px-4 py-3 font-medium text-xs">
                            {po.destination}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground text-xs">{po.rail}</td>
                          <td className="px-4 py-3">
                            <span
                              className={cn(
                                "inline-flex rounded-md px-2 py-0.5 font-medium text-xs",
                                po.status === "Settled"
                                  ? "bg-success-soft text-success-foreground"
                                  : po.status === "In transit"
                                    ? "bg-brand-soft text-brand-soft-foreground"
                                    : "bg-muted text-muted-foreground",
                              )}
                            >
                              {po.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 font-mono text-muted-foreground text-xs tabular-nums">
                            {po.arrival}
                          </td>
                          <td className="px-4 py-3 text-right font-mono font-semibold tabular-nums">
                            {po.net}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </ScrollArea>
              </div>
            </div>
          )}

          {activeNav === "webhooks" && (
            <div className="flex flex-col gap-4">
              {webhooks.map((wh) => (
                <div
                  key={wh.id}
                  className="flex flex-col gap-3 rounded-xl border bg-card p-(--surface-p) shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="truncate font-mono font-medium text-sm">{wh.url}</span>
                        <span
                          className={cn(
                            "rounded-md px-2 py-0.5 font-medium text-xs",
                            wh.status === "Healthy"
                              ? "bg-success-soft text-success-foreground"
                              : "bg-destructive/10 text-destructive",
                          )}
                        >
                          {wh.status}
                        </span>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {wh.events.map((ev) => (
                          <span
                            key={ev}
                            className="rounded border bg-background px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                          >
                            {ev}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="min-w-36"
                      pendingAnnouncement="Sending test webhook"
                      onClick={() => handleTestWebhook(wh)}
                    >
                      <SendIcon aria-hidden="true" className="group-data-pending/button:hidden" />
                      <span>Send test event</span>
                    </Button>
                  </div>
                  <div className="grid gap-3 border-t pt-3 text-xs sm:grid-cols-3">
                    <Progress label="Delivery rate" value={Math.round(wh.successRate)} />
                    <div className="flex flex-col justify-center">
                      <span className="text-muted-foreground">Avg. latency</span>
                      <span className="font-mono font-semibold tabular-nums">{wh.avgLatency}</span>
                    </div>
                    <div className="flex flex-col justify-center">
                      <span className="text-muted-foreground">Last delivery</span>
                      <span className="font-mono font-medium">{wh.lastDelivery}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeNav === "api-keys" && (
            <div className="flex flex-col gap-4 rounded-xl border bg-card p-(--surface-p) shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-base tracking-tight">API credentials</h3>
                  <p className="text-muted-foreground text-xs">
                    Scoped signing keys for {env.slug} ({env.mode})
                  </p>
                </div>
                <Dialog open={newKeyDialogOpen} onOpenChange={setNewKeyDialogOpen}>
                  <DialogTrigger className={buttonStyles({ size: "sm" })}>
                    <PlusIcon aria-hidden="true" />
                    <span>Create key</span>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogTitle>Create API key</DialogTitle>
                    <DialogDescription>
                      Generate a scoped credential for {env.slug}.
                    </DialogDescription>
                    <form onSubmit={handleCreateApiKey} className="flex flex-col gap-4">
                      <Field name="api-key-name">
                        <FieldLabel>Key label</FieldLabel>
                        <Input
                          placeholder="e.g. ERP Nightly Sync"
                          value={newKeyName}
                          onValueChange={setNewKeyName}
                        />
                      </Field>
                      <Field name="api-key-scope">
                        <FieldLabel>Scopes</FieldLabel>
                        <Input value={newKeyScope} onValueChange={setNewKeyScope} />
                      </Field>
                      <div className="flex justify-end gap-2">
                        <DialogClose className={buttonStyles({ variant: "outline" })}>
                          Cancel
                        </DialogClose>
                        <Button type="submit" disabled={!newKeyName.trim()}>
                          Generate key
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="flex flex-col divide-y rounded-xl border bg-background">
                {apiKeys.map((item) => {
                  const revealed = revealedKeyIds.has(item.id);
                  return (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-3 p-3.5"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="mt-0.5 truncate font-mono text-muted-foreground text-xs">
                          {revealed ? item.secret : item.masked}
                        </p>
                        <p className="mt-1 text-muted-foreground text-xs">
                          Scopes: <span className="font-mono">{item.scope}</span> · Used{" "}
                          {item.lastUsed}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Button
                          variant="outline"
                          size="icon"
                          aria-label={revealed ? `Hide ${item.name}` : `Reveal ${item.name}`}
                          onClick={() => toggleRevealKey(item.id)}
                        >
                          {revealed ? (
                            <EyeOffIcon aria-hidden="true" />
                          ) : (
                            <EyeIcon aria-hidden="true" />
                          )}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            toast("API key copied", {
                              description: `Copied ${item.name} to clipboard.`,
                            })
                          }
                        >
                          <CopyIcon aria-hidden="true" />
                          <span>Copy</span>
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      <OrderInspectorDrawer
        order={inspectedOrder}
        onOpenChange={(open) => {
          if (!open) setSelectedOrderId(null);
        }}
        onAction={handleOrderAction}
      />

      <Dialog open={commandOpen} onOpenChange={setCommandOpen}>
        <DialogContent className="w-[min(32rem,calc(100%-2rem))] gap-0 overflow-hidden p-0">
          <DialogTitle className="sr-only">Quick jump command palette</DialogTitle>
          <DialogDescription className="sr-only">
            Jump to dashboard sections, switch time ranges, or inspect orders.
          </DialogDescription>
          <Command className="border-0 shadow-none">
            <CommandInput
              aria-label="Search workspace commands"
              placeholder="Jump to view, range, or order…"
            />
            <CommandEmpty>No matching workspace actions.</CommandEmpty>
            <CommandList>
              <CommandGroup>
                <CommandGroupLabel>Views</CommandGroupLabel>
                {NAV_GROUPS.flatMap((g) => g.items).map((item) => {
                  const Icon = NAV_ICONS[item.id];
                  return (
                    <CommandItem
                      key={item.id}
                      value={`view-${item.id}`}
                      onSelect={() => {
                        setActiveNav(item.id);
                        setCommandOpen(false);
                      }}
                    >
                      <CommandItemIcon>
                        <Icon />
                      </CommandItemIcon>
                      <CommandItemText>{item.label}</CommandItemText>
                    </CommandItem>
                  );
                })}
              </CommandGroup>
              <CommandGroup>
                <CommandGroupLabel>Recent orders</CommandGroupLabel>
                {orders.slice(0, 4).map((order) => (
                  <CommandItem
                    key={order.id}
                    value={`${order.id} ${order.customer}`}
                    onSelect={() => {
                      setSelectedOrderId(order.id);
                      setCommandOpen(false);
                    }}
                  >
                    <CommandItemIcon>
                      <ReceiptIcon />
                    </CommandItemIcon>
                    <CommandItemText>
                      {order.id} · {order.customer} ({order.amount})
                    </CommandItemText>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
    </div>
  );
}
