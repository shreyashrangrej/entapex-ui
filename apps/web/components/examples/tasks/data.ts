export type TaskStatus = "Backlog" | "Todo" | "In Progress" | "In Review" | "Done";

export type TaskPriority = "Urgent" | "High" | "Medium" | "Low";

export type TaskLabel = "Feature" | "Bug" | "Docs" | "Infra";

export type TaskEstimate = 1 | 2 | 3 | 5 | 8;

export type Assignee = {
  id: string;
  name: string;
  initials: string;
  role: string;
  team: string;
};

export type TaskSubtask = {
  id: string;
  title: string;
  done: boolean;
};

export type TaskComment = {
  id: string;
  author: string;
  initials: string;
  time: string;
  body: string;
};

export type TaskItem = {
  id: string;
  title: string;
  description: string;
  label: TaskLabel;
  status: TaskStatus;
  priority: TaskPriority;
  estimate: TaskEstimate;
  dueDate: string;
  assignee: Assignee;
  updatedAt: string;
  subtasks: readonly TaskSubtask[];
  comments: readonly TaskComment[];
};

export const ASSIGNEES: readonly Assignee[] = [
  {
    id: "nadia",
    name: "Nadia Benali",
    initials: "NB",
    role: "Operations Lead",
    team: "Settlements",
  },
  {
    id: "tomasz",
    name: "Tomasz Kowalski",
    initials: "TK",
    role: "Staff Payments Eng",
    team: "Core Ledger",
  },
  { id: "claire", name: "Claire Dubois", initials: "CD", role: "Compliance Eng", team: "EU Risk" },
  {
    id: "kenji",
    name: "Kenji Sato",
    initials: "KS",
    role: "Infra Architect",
    team: "Edge & Webhooks",
  },
  { id: "priya", name: "Priya Nair", initials: "PN", role: "Backend Engineer", team: "Billing" },
  {
    id: "david",
    name: "David Lindqvist",
    initials: "DL",
    role: "Product Engineer",
    team: "Checkout",
  },
];

export const STATUS_OPTIONS: readonly { value: TaskStatus; label: string }[] = [
  { value: "Backlog", label: "Backlog" },
  { value: "Todo", label: "Todo" },
  { value: "In Progress", label: "In Progress" },
  { value: "In Review", label: "In Review" },
  { value: "Done", label: "Done" },
];

export const PRIORITY_OPTIONS: readonly { value: TaskPriority; label: string }[] = [
  { value: "Urgent", label: "Urgent" },
  { value: "High", label: "High" },
  { value: "Medium", label: "Medium" },
  { value: "Low", label: "Low" },
];

export const LABEL_OPTIONS: readonly { value: TaskLabel; label: string }[] = [
  { value: "Feature", label: "Feature" },
  { value: "Bug", label: "Bug" },
  { value: "Infra", label: "Infra" },
  { value: "Docs", label: "Docs" },
];

export const DUE_DATE_OPTIONS = [
  { value: "Dec 10", label: "Dec 10 (Tomorrow)" },
  { value: "Dec 12", label: "Dec 12" },
  { value: "Dec 14", label: "Dec 14 (Sprint end)" },
  { value: "Dec 18", label: "Dec 18" },
  { value: "Dec 22", label: "Dec 22" },
];

export const STATUS_FILTER_OPTIONS = [{ value: "all", label: "All statuses" }, ...STATUS_OPTIONS];

export const PRIORITY_FILTER_OPTIONS = [
  { value: "all", label: "All priorities" },
  ...PRIORITY_OPTIONS,
];

export const LABEL_FILTER_OPTIONS = [{ value: "all", label: "All labels" }, ...LABEL_OPTIONS];

export const ASSIGNEE_FILTER_OPTIONS = [
  { value: "all", label: "All assignees" },
  ...ASSIGNEES.map((a) => ({ value: a.id, label: a.name })),
];

export const SORT_OPTIONS = [
  { value: "newest", label: "Sort: Newest" },
  { value: "priority", label: "Sort: Priority" },
  { value: "estimate", label: "Sort: Estimate" },
] as const;

export const PRIORITY_WEIGHT: Record<TaskPriority, number> = {
  Urgent: 4,
  High: 3,
  Medium: 2,
  Low: 1,
};

const byId = (id: string) => ASSIGNEES.find((person) => person.id === id) ?? ASSIGNEES[0];

type RawTask = {
  id: string;
  title: string;
  label: TaskLabel;
  status: TaskStatus;
  priority: TaskPriority;
  estimate: TaskEstimate;
  dueDate: string;
  assigneeId: string;
  updatedAt: string;
  description?: string;
  subtasks?: readonly TaskSubtask[];
  comments?: readonly TaskComment[];
};

const RAW_TASKS: readonly RawTask[] = [
  {
    id: "KES-241",
    title: "Enforce idempotency keys on batch payout retries",
    description:
      "Guarantee that retried SEPA Instant payout batches reuse a deterministic Idempotency-Key header and return the original ledger batch ID on 409 conflicts.",
    label: "Bug",
    status: "In Progress",
    priority: "Urgent",
    estimate: 5,
    dueDate: "Dec 10",
    assigneeId: "tomasz",
    updatedAt: "Dec 09",
    subtasks: [
      { id: "st-1", title: "Persist idempotency hash on payout_batches table", done: true },
      { id: "st-2", title: "Return cached 200 payload on duplicate worker retry", done: true },
      { id: "st-3", title: "Add chaos test simulating mid-flight network reset", done: false },
    ],
    comments: [
      {
        id: "c-1",
        author: "Tomasz Kowalski",
        initials: "TK",
        time: "2h ago",
        body: "Migration is live in staging. Running replay tests against the Frankfurt queue now.",
      },
      {
        id: "c-2",
        author: "Nadia Benali",
        initials: "NB",
        time: "45m ago",
        body: "Let's ship before Thursday's 08:00 SEPA cutoff once the chaos test passes.",
      },
    ],
  },
  {
    id: "KES-240",
    title: "Add SEPA Instant settlement column to ledger CSV export",
    description:
      "Finance teams need a dedicated `settlement_rail` column in scheduled CSV exports to reconcile instant transfers separately from standard SEPA Credit batches.",
    label: "Feature",
    status: "In Review",
    priority: "High",
    estimate: 3,
    dueDate: "Dec 11",
    assigneeId: "nadia",
    updatedAt: "Dec 09",
    subtasks: [
      { id: "st-4", title: "Extend CSV serializer schema with settlement_rail", done: true },
      { id: "st-5", title: "Verify backward compatibility with existing ERP parsers", done: true },
      { id: "st-6", title: "Update export documentation screenshot", done: false },
    ],
    comments: [
      {
        id: "c-3",
        author: "Claire Dubois",
        initials: "CD",
        time: "1h ago",
        body: "Validated against Atelier Nord's accounting import—headers parse cleanly.",
      },
    ],
  },
  {
    id: "KES-239",
    title: "Rotate webhook HMAC signing keys without dropping in-flight events",
    description:
      "Support dual-key signature verification for a 24-hour grace window during secret rotation so downstream merchant servers verify both old and new headers seamlessly.",
    label: "Infra",
    status: "In Progress",
    priority: "High",
    estimate: 5,
    dueDate: "Dec 12",
    assigneeId: "kenji",
    updatedAt: "Dec 09",
    subtasks: [
      { id: "st-7", title: "Emit dual t=,v1=,v1= header signatures during window", done: true },
      { id: "st-8", title: "Add SDK helper for multi-signature verification", done: false },
    ],
    comments: [
      {
        id: "c-4",
        author: "Kenji Sato",
        initials: "KS",
        time: "3h ago",
        body: "Edge dispatcher now signs with both active and expiring keys when grace_until > now.",
      },
    ],
  },
  {
    id: "KES-238",
    title: "Document 3DS2 challenge fallback codes for Nordic card issuers",
    label: "Docs",
    status: "Todo",
    priority: "Medium",
    estimate: 2,
    dueDate: "Dec 14",
    assigneeId: "claire",
    updatedAt: "Dec 08",
  },
  {
    id: "KES-237",
    title: "Fix timezone offset drift in Monday revenue digest scheduler",
    label: "Bug",
    status: "Done",
    priority: "High",
    estimate: 2,
    dueDate: "Dec 08",
    assigneeId: "priya",
    updatedAt: "Dec 08",
  },
  {
    id: "KES-236",
    title: "Support partial refunds on multi-currency subscription invoices",
    label: "Feature",
    status: "Todo",
    priority: "Medium",
    estimate: 5,
    dueDate: "Dec 14",
    assigneeId: "david",
    updatedAt: "Dec 08",
  },
  {
    id: "KES-235",
    title: "Reduce cold-start memory footprint on Frankfurt edge workers",
    label: "Infra",
    status: "In Review",
    priority: "Medium",
    estimate: 3,
    dueDate: "Dec 12",
    assigneeId: "kenji",
    updatedAt: "Dec 07",
  },
  {
    id: "KES-234",
    title: "Prevent duplicate dispute emails when network retries webhook",
    label: "Bug",
    status: "Done",
    priority: "Urgent",
    estimate: 3,
    dueDate: "Dec 07",
    assigneeId: "tomasz",
    updatedAt: "Dec 07",
  },
  {
    id: "KES-233",
    title: "Add VAT number format check for EU checkout billing forms",
    label: "Feature",
    status: "In Progress",
    priority: "Medium",
    estimate: 3,
    dueDate: "Dec 13",
    assigneeId: "claire",
    updatedAt: "Dec 07",
  },
  {
    id: "KES-232",
    title: "Backfill audit actor metadata for legacy API token revocations",
    label: "Infra",
    status: "Backlog",
    priority: "Low",
    estimate: 2,
    dueDate: "Dec 18",
    assigneeId: "priya",
    updatedAt: "Dec 06",
  },
  {
    id: "KES-231",
    title: "Publish TypeScript SDK v2 migration examples for webhooks",
    label: "Docs",
    status: "Done",
    priority: "Low",
    estimate: 2,
    dueDate: "Dec 06",
    assigneeId: "nadia",
    updatedAt: "Dec 06",
  },
  {
    id: "KES-230",
    title: "Surface rate-limit remaining headers in sandbox inspector",
    label: "Feature",
    status: "Todo",
    priority: "Low",
    estimate: 1,
    dueDate: "Dec 15",
    assigneeId: "david",
    updatedAt: "Dec 05",
  },
  {
    id: "KES-229",
    title: "Retry dead-lettered settlement notifications with exponential jitter",
    label: "Infra",
    status: "In Progress",
    priority: "High",
    estimate: 5,
    dueDate: "Dec 13",
    assigneeId: "kenji",
    updatedAt: "Dec 05",
  },
  {
    id: "KES-228",
    title: "Correct rounding on zero-decimal JPY invoice line items",
    label: "Bug",
    status: "In Review",
    priority: "Urgent",
    estimate: 3,
    dueDate: "Dec 11",
    assigneeId: "priya",
    updatedAt: "Dec 04",
  },
  {
    id: "KES-227",
    title: "Allow workspace owners to export role membership snapshots",
    label: "Feature",
    status: "Backlog",
    priority: "Medium",
    estimate: 3,
    dueDate: "Dec 20",
    assigneeId: "nadia",
    updatedAt: "Dec 04",
  },
  {
    id: "KES-226",
    title: "Clarify idempotency window retention in REST API reference",
    label: "Docs",
    status: "Done",
    priority: "Low",
    estimate: 1,
    dueDate: "Dec 03",
    assigneeId: "claire",
    updatedAt: "Dec 03",
  },
  {
    id: "KES-225",
    title: "Streamline read-replica failover checks during weekly maintenance",
    label: "Infra",
    status: "Todo",
    priority: "High",
    estimate: 5,
    dueDate: "Dec 14",
    assigneeId: "tomasz",
    updatedAt: "Dec 02",
  },
  {
    id: "KES-224",
    title: "Persist column sort selection across pagination changes",
    label: "Feature",
    status: "Done",
    priority: "Low",
    estimate: 2,
    dueDate: "Dec 02",
    assigneeId: "david",
    updatedAt: "Dec 01",
  },
  {
    id: "KES-223",
    title: "Mask card last-four digits in staging webhook replay logs",
    label: "Infra",
    status: "Done",
    priority: "High",
    estimate: 2,
    dueDate: "Nov 30",
    assigneeId: "kenji",
    updatedAt: "Nov 30",
  },
  {
    id: "KES-222",
    title: "Add retry-after backoff notes to rate-limiting guide",
    label: "Docs",
    status: "Backlog",
    priority: "Low",
    estimate: 1,
    dueDate: "Dec 22",
    assigneeId: "claire",
    updatedAt: "Nov 29",
  },
  {
    id: "KES-221",
    title: "Fix stale currency symbol after switching workspace locale",
    label: "Bug",
    status: "In Review",
    priority: "Medium",
    estimate: 2,
    dueDate: "Dec 12",
    assigneeId: "priya",
    updatedAt: "Nov 28",
  },
  {
    id: "KES-220",
    title: "Emit settlement.delayed webhook event for bank holidays",
    label: "Feature",
    status: "Todo",
    priority: "High",
    estimate: 3,
    dueDate: "Dec 14",
    assigneeId: "tomasz",
    updatedAt: "Nov 27",
  },
  {
    id: "KES-219",
    title: "Verify TLS 1.3 cipher rotation on merchant payout endpoints",
    label: "Infra",
    status: "Done",
    priority: "Medium",
    estimate: 3,
    dueDate: "Nov 26",
    assigneeId: "nadia",
    updatedAt: "Nov 26",
  },
  {
    id: "KES-218",
    title: "Export invoice tax breakdown rows in German GoBD format",
    label: "Feature",
    status: "Backlog",
    priority: "Medium",
    estimate: 8,
    dueDate: "Dec 22",
    assigneeId: "david",
    updatedAt: "Nov 25",
  },
];

export const INITIAL_TASKS: readonly TaskItem[] = RAW_TASKS.map((raw) => {
  const assignee = byId(raw.assigneeId);
  const isDone = raw.status === "Done";
  return {
    id: raw.id,
    title: raw.title,
    description:
      raw.description ??
      `Scoped deliverable in Kestrel Core · Sprint 42 owned by ${assignee.name} (${assignee.team}). Includes unit verification and staging replay before merge.`,
    label: raw.label,
    status: raw.status,
    priority: raw.priority,
    estimate: raw.estimate,
    dueDate: raw.dueDate,
    assignee,
    updatedAt: raw.updatedAt,
    subtasks: raw.subtasks ?? [
      {
        id: `${raw.id}-1`,
        title: "Implement core handler & schema validation",
        done: isDone || raw.status === "In Review",
      },
      { id: `${raw.id}-2`, title: "Add integration test coverage & staging check", done: isDone },
    ],
    comments: raw.comments ?? [
      {
        id: `${raw.id}-c1`,
        author: assignee.name,
        initials: assignee.initials,
        time: raw.updatedAt,
        body: `Picked up ${raw.id} for Sprint 42 (${raw.estimate} pts). Tracking target due date ${raw.dueDate}.`,
      },
    ],
  };
});
