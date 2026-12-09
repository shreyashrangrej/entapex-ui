export type TimeRange = "7d" | "30d" | "90d";

export type DashboardNavId =
  | "overview"
  | "analytics"
  | "orders"
  | "customers"
  | "payouts"
  | "webhooks"
  | "api-keys";

export type WorkspaceEnv = {
  id: string;
  name: string;
  slug: string;
  mode: "Live" | "Sandbox";
  region: string;
  currency: string;
};

export type KpiMetric = {
  id: "revenue" | "orders" | "conversion" | "aov";
  label: string;
  value: string;
  delta: string;
  positive: boolean;
  comparison: string;
  secondary: string;
  sparkline: readonly number[];
};

export type RevenuePoint = {
  label: string;
  axisLabel?: string;
  amount: number;
  priorAmount: number;
  orders: number;
};

export type BreakdownRow = {
  id: string;
  name: string;
  share: number;
  revenue: string;
  orders: number;
  delta: string;
};

export type OrderStatus = "Paid" | "Processing" | "Pending" | "Refunded";

export type OrderTimelineStep = {
  title: string;
  time: string;
  detail: string;
  status: "complete" | "current" | "upcoming";
};

export type OrderRow = {
  id: string;
  customer: string;
  company: string;
  email: string;
  initials: string;
  plan: string;
  paymentMethod: string;
  country: string;
  status: OrderStatus;
  date: string;
  amount: string;
  subtotal: string;
  fee: string;
  tax: string;
  net: string;
  timeline: readonly OrderTimelineStep[];
};

export type ActivityEvent = {
  id: string;
  title: string;
  time: string;
  dateTime: string;
  description: string;
  badge: string;
  status: "complete" | "current" | "upcoming";
};

export type TopAccount = {
  id: string;
  name: string;
  contact: string;
  email: string;
  initials: string;
  plan: string;
  mrr: string;
  ltv: string;
  seatsUsed: number;
  seatsTotal: number;
  renewal: string;
  health: number;
  region: string;
};

export type PayoutRow = {
  id: string;
  destination: string;
  rail: string;
  status: "Settled" | "In transit" | "Scheduled";
  arrival: string;
  gross: string;
  fees: string;
  net: string;
};

export type WebhookEndpoint = {
  id: string;
  url: string;
  events: readonly string[];
  status: "Healthy" | "Degraded";
  successRate: number;
  avgLatency: string;
  lastDelivery: string;
};

export type ApiKeyRecord = {
  id: string;
  name: string;
  prefix: string;
  masked: string;
  secret: string;
  scope: string;
  lastUsed: string;
  created: string;
};

export type DashboardNotification = {
  id: string;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
};

export type FunnelStage = {
  id: string;
  label: string;
  count: string;
  rate: number;
  dropoff: string;
};

export type DashboardPeriodData = {
  summaryTotal: string;
  summaryDelta: string;
  priorTotal: string;
  dailyAvg: string;
  peakLabel: string;
  peakValue: string;
  netMargin: string;
  periodLabel: string;
  yMax: number;
  yTicks: readonly number[];
  ordersMax: number;
  ordersTicks: readonly number[];
  kpis: readonly KpiMetric[];
  series: readonly RevenuePoint[];
  channels: readonly BreakdownRow[];
  methods: readonly BreakdownRow[];
  regions: readonly BreakdownRow[];
  funnel: readonly FunnelStage[];
};

export const WORKSPACE_ENVS: readonly WorkspaceEnv[] = [
  {
    id: "eu-live",
    name: "Kestrel EU",
    slug: "kestrel-eu",
    mode: "Live",
    region: "Frankfurt · eu-central",
    currency: "USD",
  },
  {
    id: "us-live",
    name: "Kestrel US",
    slug: "kestrel-us",
    mode: "Live",
    region: "Virginia · us-east",
    currency: "USD",
  },
  {
    id: "sandbox",
    name: "Kestrel Sandbox",
    slug: "kestrel-dev",
    mode: "Sandbox",
    region: "Dublin · eu-west",
    currency: "USD",
  },
];

export const TIME_RANGE_LABELS: Record<TimeRange, string> = {
  "7d": "7 days",
  "30d": "30 days",
  "90d": "90 days",
};

export const PERIOD_DATA: Record<TimeRange, DashboardPeriodData> = {
  "7d": {
    summaryTotal: "$21,840",
    summaryDelta: "+9.1% vs prior 7 days",
    priorTotal: "$20,018",
    dailyAvg: "$3,120",
    peakLabel: "Dec 09",
    peakValue: "$3,940",
    netMargin: "94.4%",
    periodLabel: "Dec 03 – Dec 09, 2026",
    yMax: 4500,
    yTicks: [0, 1500, 3000, 4500],
    ordersMax: 80,
    ordersTicks: [0, 25, 50, 75],
    kpis: [
      {
        id: "revenue",
        label: "Gross revenue",
        value: "$21,840",
        delta: "+9.1%",
        positive: true,
        comparison: "vs prior 7d",
        secondary: "Net $20,612 after fees",
        sparkline: [2480, 2810, 2640, 3190, 3420, 3360, 3940],
      },
      {
        id: "orders",
        label: "Paid orders",
        value: "368",
        delta: "+6.4%",
        positive: true,
        comparison: "vs prior 7d",
        secondary: "98.9% auth capture rate",
        sparkline: [42, 48, 45, 54, 59, 56, 64],
      },
      {
        id: "conversion",
        label: "Conversion rate",
        value: "3.92%",
        delta: "+0.18%",
        positive: true,
        comparison: "vs prior 7d",
        secondary: "9,388 checkout sessions",
        sparkline: [3.6, 3.72, 3.68, 3.81, 3.88, 3.84, 3.92],
      },
      {
        id: "aov",
        label: "Avg. order value",
        value: "$59.35",
        delta: "-0.6%",
        positive: false,
        comparison: "vs prior 7d",
        secondary: "Median basket $49.00",
        sparkline: [61.2, 60.4, 59.9, 60.1, 59.4, 59.1, 59.35],
      },
    ],
    series: [
      { label: "Dec 03", axisLabel: "Dec 03", amount: 2480, priorAmount: 2290, orders: 42 },
      { label: "Dec 04", axisLabel: "Dec 04", amount: 2810, priorAmount: 2510, orders: 48 },
      { label: "Dec 05", axisLabel: "Dec 05", amount: 2640, priorAmount: 2680, orders: 45 },
      { label: "Dec 06", axisLabel: "Dec 06", amount: 3190, priorAmount: 2890, orders: 54 },
      { label: "Dec 07", axisLabel: "Dec 07", amount: 3420, priorAmount: 3040, orders: 59 },
      { label: "Dec 08", axisLabel: "Dec 08", amount: 3360, priorAmount: 3180, orders: 56 },
      { label: "Dec 09", axisLabel: "Dec 09", amount: 3940, priorAmount: 3428, orders: 64 },
    ],
    channels: [
      {
        id: "direct",
        name: "Direct checkout",
        share: 44,
        revenue: "$9,610",
        orders: 162,
        delta: "+3.2%",
      },
      {
        id: "partners",
        name: "Partner referrals",
        share: 26,
        revenue: "$5,678",
        orders: 95,
        delta: "+1.8%",
      },
      {
        id: "organic",
        name: "Organic search",
        share: 16,
        revenue: "$3,494",
        orders: 61,
        delta: "+0.9%",
      },
      {
        id: "email",
        name: "Lifecycle email",
        share: 9,
        revenue: "$1,966",
        orders: 33,
        delta: "-0.4%",
      },
      {
        id: "affiliates",
        name: "Affiliates",
        share: 5,
        revenue: "$1,092",
        orders: 17,
        delta: "+0.2%",
      },
    ],
    methods: [
      {
        id: "card",
        name: "Cards (Visa / MC)",
        share: 52,
        revenue: "$11,357",
        orders: 191,
        delta: "+2.1%",
      },
      {
        id: "sepa",
        name: "SEPA Instant",
        share: 24,
        revenue: "$5,242",
        orders: 88,
        delta: "+4.4%",
      },
      {
        id: "apple-pay",
        name: "Apple Pay",
        share: 14,
        revenue: "$3,058",
        orders: 52,
        delta: "+1.6%",
      },
      {
        id: "wire",
        name: "Invoice / Bank wire",
        share: 7,
        revenue: "$1,528",
        orders: 25,
        delta: "-0.5%",
      },
      {
        id: "ideal",
        name: "iDEAL & Bancontact",
        share: 3,
        revenue: "$655",
        orders: 12,
        delta: "+0.3%",
      },
    ],
    regions: [
      {
        id: "de",
        name: "Germany & Austria",
        share: 34,
        revenue: "$7,426",
        orders: 124,
        delta: "+3.1%",
      },
      {
        id: "fr",
        name: "France & Benelux",
        share: 25,
        revenue: "$5,460",
        orders: 92,
        delta: "+2.4%",
      },
      {
        id: "uk",
        name: "United Kingdom",
        share: 19,
        revenue: "$4,150",
        orders: 70,
        delta: "+1.2%",
      },
      { id: "nordics", name: "Nordics", share: 13, revenue: "$2,839", orders: 48, delta: "+0.8%" },
      {
        id: "rest",
        name: "Rest of world",
        share: 9,
        revenue: "$1,965",
        orders: 34,
        delta: "+0.5%",
      },
    ],
    funnel: [
      {
        id: "sessions",
        label: "Checkout sessions",
        count: "9,388",
        rate: 100,
        dropoff: "Baseline",
      },
      {
        id: "payment",
        label: "Payment details entered",
        count: "1,182",
        rate: 58,
        dropoff: "12.6% of visits",
      },
      { id: "3ds", label: "3DS2 / SCA passed", count: "402", rate: 41, dropoff: "96.4% pass rate" },
      { id: "captured", label: "Settled orders", count: "368", rate: 34, dropoff: "3.92% overall" },
    ],
  },
  "30d": {
    summaryTotal: "$84,290",
    summaryDelta: "+12.4% vs prior 30 days",
    priorTotal: "$74,990",
    dailyAvg: "$2,810",
    peakLabel: "Dec 09",
    peakValue: "$9,180",
    netMargin: "94.2%",
    periodLabel: "Nov 10 – Dec 09, 2026",
    yMax: 10000,
    yTicks: [0, 3300, 6600, 10000],
    ordersMax: 180,
    ordersTicks: [0, 60, 120, 180],
    kpis: [
      {
        id: "revenue",
        label: "Gross revenue",
        value: "$84,290",
        delta: "+12.4%",
        positive: true,
        comparison: "vs prior 30d",
        secondary: "Net $79,410 after fees",
        sparkline: [5240, 5890, 5410, 6420, 7180, 6890, 7640, 7310, 8120, 8490, 9180],
      },
      {
        id: "orders",
        label: "Paid orders",
        value: "1,428",
        delta: "+8.7%",
        positive: true,
        comparison: "vs prior 30d",
        secondary: "98.6% auth capture rate",
        sparkline: [94, 108, 102, 118, 129, 122, 136, 131, 145, 152, 166],
      },
      {
        id: "conversion",
        label: "Conversion rate",
        value: "3.84%",
        delta: "+0.24%",
        positive: true,
        comparison: "vs prior 30d",
        secondary: "37,180 checkout sessions",
        sparkline: [3.48, 3.55, 3.51, 3.62, 3.69, 3.66, 3.74, 3.72, 3.79, 3.81, 3.84],
      },
      {
        id: "aov",
        label: "Avg. order value",
        value: "$59.03",
        delta: "-0.3%",
        positive: false,
        comparison: "vs prior 30d",
        secondary: "Median basket $48.00",
        sparkline: [60.2, 59.8, 60.1, 59.6, 59.3, 59.5, 59.2, 58.9, 59.1, 59.0, 59.03],
      },
    ],
    series: [
      { label: "Nov 10", axisLabel: "Nov 10", amount: 5240, priorAmount: 4780, orders: 94 },
      { label: "Nov 13", amount: 5890, priorAmount: 5120, orders: 108 },
      { label: "Nov 16", axisLabel: "Nov 16", amount: 5410, priorAmount: 5340, orders: 102 },
      { label: "Nov 19", amount: 6420, priorAmount: 5690, orders: 118 },
      { label: "Nov 22", axisLabel: "Nov 22", amount: 7180, priorAmount: 6150, orders: 129 },
      { label: "Nov 25", amount: 6890, priorAmount: 6420, orders: 122 },
      { label: "Nov 28", axisLabel: "Nov 28", amount: 7640, priorAmount: 6780, orders: 136 },
      { label: "Dec 01", amount: 7310, priorAmount: 6910, orders: 131 },
      { label: "Dec 04", axisLabel: "Dec 04", amount: 8120, priorAmount: 7240, orders: 145 },
      { label: "Dec 07", amount: 8490, priorAmount: 7520, orders: 152 },
      { label: "Dec 09", axisLabel: "Dec 09", amount: 9180, priorAmount: 7890, orders: 166 },
    ],
    channels: [
      {
        id: "direct",
        name: "Direct checkout",
        share: 42,
        revenue: "$35,402",
        orders: 598,
        delta: "+4.1%",
      },
      {
        id: "partners",
        name: "Partner referrals",
        share: 27,
        revenue: "$22,758",
        orders: 386,
        delta: "+2.6%",
      },
      {
        id: "organic",
        name: "Organic search",
        share: 15,
        revenue: "$12,644",
        orders: 215,
        delta: "+1.1%",
      },
      {
        id: "email",
        name: "Lifecycle email",
        share: 10,
        revenue: "$8,429",
        orders: 143,
        delta: "+0.4%",
      },
      {
        id: "affiliates",
        name: "Affiliates",
        share: 6,
        revenue: "$5,057",
        orders: 86,
        delta: "-0.2%",
      },
    ],
    methods: [
      {
        id: "card",
        name: "Cards (Visa / MC)",
        share: 51,
        revenue: "$42,988",
        orders: 728,
        delta: "+1.8%",
      },
      {
        id: "sepa",
        name: "SEPA Instant",
        share: 25,
        revenue: "$21,073",
        orders: 357,
        delta: "+5.2%",
      },
      {
        id: "apple-pay",
        name: "Apple Pay",
        share: 13,
        revenue: "$10,958",
        orders: 186,
        delta: "+2.0%",
      },
      {
        id: "wire",
        name: "Invoice / Bank wire",
        share: 8,
        revenue: "$6,743",
        orders: 114,
        delta: "+0.6%",
      },
      {
        id: "ideal",
        name: "iDEAL & Bancontact",
        share: 3,
        revenue: "$2,528",
        orders: 43,
        delta: "+0.2%",
      },
    ],
    regions: [
      {
        id: "de",
        name: "Germany & Austria",
        share: 33,
        revenue: "$27,816",
        orders: 471,
        delta: "+3.9%",
      },
      {
        id: "fr",
        name: "France & Benelux",
        share: 26,
        revenue: "$21,915",
        orders: 371,
        delta: "+2.8%",
      },
      {
        id: "uk",
        name: "United Kingdom",
        share: 18,
        revenue: "$15,172",
        orders: 257,
        delta: "+1.4%",
      },
      {
        id: "nordics",
        name: "Nordics",
        share: 14,
        revenue: "$11,801",
        orders: 200,
        delta: "+1.1%",
      },
      {
        id: "rest",
        name: "Rest of world",
        share: 9,
        revenue: "$7,586",
        orders: 129,
        delta: "+0.7%",
      },
    ],
    funnel: [
      {
        id: "sessions",
        label: "Checkout sessions",
        count: "37,180",
        rate: 100,
        dropoff: "Baseline",
      },
      {
        id: "payment",
        label: "Payment details entered",
        count: "4,610",
        rate: 62,
        dropoff: "12.4% of visits",
      },
      {
        id: "3ds",
        label: "3DS2 / SCA passed",
        count: "1,568",
        rate: 44,
        dropoff: "96.1% pass rate",
      },
      {
        id: "captured",
        label: "Settled orders",
        count: "1,428",
        rate: 36,
        dropoff: "3.84% overall",
      },
    ],
  },
  "90d": {
    summaryTotal: "$238,640",
    summaryDelta: "+18.6% vs prior 90 days",
    priorTotal: "$201,214",
    dailyAvg: "$2,652",
    peakLabel: "Dec 09",
    peakValue: "$27,900",
    netMargin: "94.5%",
    periodLabel: "Sep 11 – Dec 09, 2026",
    yMax: 30000,
    yTicks: [0, 10000, 20000, 30000],
    ordersMax: 520,
    ordersTicks: [0, 170, 340, 510],
    kpis: [
      {
        id: "revenue",
        label: "Gross revenue",
        value: "$238,640",
        delta: "+18.6%",
        positive: true,
        comparison: "vs prior 90d",
        secondary: "Net $225,515 after fees",
        sparkline: [15800, 16900, 18400, 17900, 20600, 21800, 23400, 24900, 26300, 27900],
      },
      {
        id: "orders",
        label: "Paid orders",
        value: "4,082",
        delta: "+14.2%",
        positive: true,
        comparison: "vs prior 90d",
        secondary: "98.4% auth capture rate",
        sparkline: [272, 294, 318, 310, 356, 378, 405, 428, 452, 482],
      },
      {
        id: "conversion",
        label: "Conversion rate",
        value: "3.79%",
        delta: "+0.41%",
        positive: true,
        comparison: "vs prior 90d",
        secondary: "107,704 checkout sessions",
        sparkline: [3.32, 3.41, 3.48, 3.46, 3.55, 3.61, 3.66, 3.71, 3.75, 3.79],
      },
      {
        id: "aov",
        label: "Avg. order value",
        value: "$58.46",
        delta: "+1.8%",
        positive: true,
        comparison: "vs prior 90d",
        secondary: "Median basket $47.50",
        sparkline: [56.8, 57.1, 57.4, 57.2, 57.9, 58.1, 58.0, 58.3, 58.4, 58.46],
      },
    ],
    series: [
      { label: "Sep 15", axisLabel: "Sep 15", amount: 15800, priorAmount: 13900, orders: 272 },
      { label: "Sep 25", amount: 16900, priorAmount: 14600, orders: 294 },
      { label: "Oct 05", axisLabel: "Oct 05", amount: 18400, priorAmount: 15400, orders: 318 },
      { label: "Oct 15", amount: 17900, priorAmount: 16100, orders: 310 },
      { label: "Oct 25", axisLabel: "Oct 25", amount: 20600, priorAmount: 17200, orders: 356 },
      { label: "Nov 04", amount: 21800, priorAmount: 18400, orders: 378 },
      { label: "Nov 14", axisLabel: "Nov 14", amount: 23400, priorAmount: 19600, orders: 405 },
      { label: "Nov 24", amount: 24900, priorAmount: 20900, orders: 428 },
      { label: "Dec 04", amount: 26300, priorAmount: 22100, orders: 452 },
      { label: "Dec 09", axisLabel: "Dec 09", amount: 27900, priorAmount: 23400, orders: 482 },
    ],
    channels: [
      {
        id: "direct",
        name: "Direct checkout",
        share: 40,
        revenue: "$95,456",
        orders: 1632,
        delta: "+5.3%",
      },
      {
        id: "partners",
        name: "Partner referrals",
        share: 28,
        revenue: "$66,819",
        orders: 1143,
        delta: "+3.4%",
      },
      {
        id: "organic",
        name: "Organic search",
        share: 17,
        revenue: "$40,569",
        orders: 694,
        delta: "+1.9%",
      },
      {
        id: "email",
        name: "Lifecycle email",
        share: 9,
        revenue: "$21,478",
        orders: 367,
        delta: "+0.8%",
      },
      {
        id: "affiliates",
        name: "Affiliates",
        share: 6,
        revenue: "$14,318",
        orders: 246,
        delta: "+0.3%",
      },
    ],
    methods: [
      {
        id: "card",
        name: "Cards (Visa / MC)",
        share: 50,
        revenue: "$119,320",
        orders: 2041,
        delta: "+2.4%",
      },
      {
        id: "sepa",
        name: "SEPA Instant",
        share: 26,
        revenue: "$62,046",
        orders: 1061,
        delta: "+6.8%",
      },
      {
        id: "apple-pay",
        name: "Apple Pay",
        share: 13,
        revenue: "$31,023",
        orders: 531,
        delta: "+2.9%",
      },
      {
        id: "wire",
        name: "Invoice / Bank wire",
        share: 8,
        revenue: "$19,091",
        orders: 327,
        delta: "+1.0%",
      },
      {
        id: "ideal",
        name: "iDEAL & Bancontact",
        share: 3,
        revenue: "$7,160",
        orders: 122,
        delta: "+0.4%",
      },
    ],
    regions: [
      {
        id: "de",
        name: "Germany & Austria",
        share: 32,
        revenue: "$76,365",
        orders: 1306,
        delta: "+4.8%",
      },
      {
        id: "fr",
        name: "France & Benelux",
        share: 26,
        revenue: "$62,046",
        orders: 1061,
        delta: "+3.6%",
      },
      {
        id: "uk",
        name: "United Kingdom",
        share: 19,
        revenue: "$45,342",
        orders: 776,
        delta: "+2.1%",
      },
      {
        id: "nordics",
        name: "Nordics",
        share: 14,
        revenue: "$33,410",
        orders: 571,
        delta: "+1.7%",
      },
      {
        id: "rest",
        name: "Rest of world",
        share: 9,
        revenue: "$21,477",
        orders: 368,
        delta: "+1.1%",
      },
    ],
    funnel: [
      {
        id: "sessions",
        label: "Checkout sessions",
        count: "107,704",
        rate: 100,
        dropoff: "Baseline",
      },
      {
        id: "payment",
        label: "Payment details entered",
        count: "13,240",
        rate: 64,
        dropoff: "12.3% of visits",
      },
      {
        id: "3ds",
        label: "3DS2 / SCA passed",
        count: "4,492",
        rate: 46,
        dropoff: "95.9% pass rate",
      },
      {
        id: "captured",
        label: "Settled orders",
        count: "4,082",
        rate: 38,
        dropoff: "3.79% overall",
      },
    ],
  },
};

export const INITIAL_ORDERS: readonly OrderRow[] = [
  {
    id: "ORD-4829",
    customer: "Claire Dubois",
    company: "Atelier Nord SAS",
    email: "claire@atelier-nord.fr",
    initials: "CD",
    plan: "Growth Annual",
    paymentMethod: "SEPA Instant · FR76 ••9104",
    country: "France",
    status: "Paid",
    date: "Dec 09, 2026",
    amount: "$1,440.00",
    subtotal: "$1,200.00",
    fee: "$21.60",
    tax: "$240.00",
    net: "$1,418.40",
    timeline: [
      {
        title: "Invoice created",
        time: "09:12",
        detail: "Annual renewal generated automatically",
        status: "complete",
      },
      {
        title: "SEPA Instant authorized",
        time: "09:13",
        detail: "Mandate ref MN-88412 verified",
        status: "complete",
      },
      {
        title: "Funds settled to ledger",
        time: "09:13",
        detail: "Queued for Dec 11 bank payout",
        status: "complete",
      },
    ],
  },
  {
    id: "ORD-4828",
    customer: "Kenji Sato",
    company: "HarborGrid KK",
    email: "k.sato@harborgrid.jp",
    initials: "KS",
    plan: "Usage Top-up",
    paymentMethod: "Visa Corporate · ••4242",
    country: "Japan",
    status: "Processing",
    date: "Dec 09, 2026",
    amount: "$320.00",
    subtotal: "$320.00",
    fee: "$9.58",
    tax: "$0.00",
    net: "$310.42",
    timeline: [
      {
        title: "Payment intent created",
        time: "08:44",
        detail: "Auto-top-up threshold triggered",
        status: "complete",
      },
      {
        title: "3DS2 frictionless approval",
        time: "08:44",
        detail: "Issuer approved (ECI 05)",
        status: "complete",
      },
      {
        title: "Clearing with card network",
        time: "In progress",
        detail: "Expected settlement within 2 hours",
        status: "current",
      },
    ],
  },
  {
    id: "ORD-4827",
    customer: "Tomasz Kowalski",
    company: "VeloxPay Sp. z o.o.",
    email: "tomasz@veloxpay.pl",
    initials: "TK",
    plan: "Team Seats (12)",
    paymentMethod: "Mastercard · ••8819",
    country: "Poland",
    status: "Paid",
    date: "Dec 08, 2026",
    amount: "$720.00",
    subtotal: "$600.00",
    fee: "$18.40",
    tax: "$120.00",
    net: "$701.60",
    timeline: [
      {
        title: "Seat upgrade requested",
        time: "Dec 08",
        detail: "Added 4 additional operations seats",
        status: "complete",
      },
      {
        title: "Card captured",
        time: "Dec 08",
        detail: "Zero risk score · AVS matched",
        status: "complete",
      },
      {
        title: "Receipt emailed",
        time: "Dec 08",
        detail: "Sent PDF invoice to billing@veloxpay.pl",
        status: "complete",
      },
    ],
  },
  {
    id: "ORD-4826",
    customer: "Priya Nair",
    company: "Meridian Labs Pvt",
    email: "priya@meridianlabs.in",
    initials: "PN",
    plan: "Scale Monthly",
    paymentMethod: "Bank Wire · SWIFT",
    country: "India",
    status: "Pending",
    date: "Dec 08, 2026",
    amount: "$490.00",
    subtotal: "$490.00",
    fee: "$12.00",
    tax: "$0.00",
    net: "$478.00",
    timeline: [
      {
        title: "Wire instructions issued",
        time: "Dec 08",
        detail: "Reference KST-4826 sent to finance",
        status: "complete",
      },
      {
        title: "Awaiting correspondent bank",
        time: "Pending",
        detail: "Typical clearance 1–2 business days",
        status: "current",
      },
      {
        title: "Auto-reconcile invoice",
        time: "Upcoming",
        detail: "Will unlock Scale quota immediately",
        status: "upcoming",
      },
    ],
  },
  {
    id: "ORD-4825",
    customer: "David Lindqvist",
    company: "FjordData AB",
    email: "david@fjorddata.se",
    initials: "DL",
    plan: "Growth Monthly",
    paymentMethod: "Apple Pay · Visa ••1092",
    country: "Sweden",
    status: "Paid",
    date: "Dec 07, 2026",
    amount: "$149.00",
    subtotal: "$124.17",
    fee: "$4.62",
    tax: "$24.83",
    net: "$144.38",
    timeline: [
      {
        title: "Recurring charge authorized",
        time: "Dec 07",
        detail: "Network token refreshed automatically",
        status: "complete",
      },
      {
        title: "Settled to EU ledger",
        time: "Dec 07",
        detail: "Included in payout PO-9018",
        status: "complete",
      },
    ],
  },
  {
    id: "ORD-4824",
    customer: "Hannah Osei",
    company: "Koral Studio Ltd",
    email: "hannah@koralstudio.uk",
    initials: "HO",
    plan: "Starter Annual",
    paymentMethod: "Visa Debit · ••6501",
    country: "United Kingdom",
    status: "Refunded",
    date: "Dec 07, 2026",
    amount: "$240.00",
    subtotal: "$200.00",
    fee: "$0.00",
    tax: "$40.00",
    net: "$0.00",
    timeline: [
      {
        title: "Payment captured",
        time: "Dec 07",
        detail: "Initial annual subscription charge",
        status: "complete",
      },
      {
        title: "Refund requested",
        time: "Dec 07",
        detail: "Customer switched to Growth Annual",
        status: "complete",
      },
      {
        title: "Full refund settled",
        time: "Dec 08",
        detail: "Returned $240.00 to original card",
        status: "complete",
      },
    ],
  },
  {
    id: "ORD-4823",
    customer: "Mateo Alvarez",
    company: "Solaris Ops SL",
    email: "mateo@solarisops.es",
    initials: "MA",
    plan: "Growth Annual",
    paymentMethod: "SEPA Instant · ES91 ••3302",
    country: "Spain",
    status: "Paid",
    date: "Dec 06, 2026",
    amount: "$1,440.00",
    subtotal: "$1,200.00",
    fee: "$21.60",
    tax: "$240.00",
    net: "$1,418.40",
    timeline: [
      {
        title: "Invoice paid via SEPA",
        time: "Dec 06",
        detail: "Instant settlement confirmed",
        status: "complete",
      },
      {
        title: "VAT reverse-charge verified",
        time: "Dec 06",
        detail: "VIES ID ESB84192014 validated",
        status: "complete",
      },
    ],
  },
  {
    id: "ORD-4822",
    customer: "Anja Lindner",
    company: "RheinWerk GmbH",
    email: "anja@rheinwerk.de",
    initials: "AL",
    plan: "Enterprise Add-on",
    paymentMethod: "SEPA Direct · DE89 ••5190",
    country: "Germany",
    status: "Paid",
    date: "Dec 06, 2026",
    amount: "$2,180.00",
    subtotal: "$1,831.93",
    fee: "$28.90",
    tax: "$348.07",
    net: "$2,151.10",
    timeline: [
      {
        title: "Dedicated IP & SLA add-on",
        time: "Dec 06",
        detail: "Provisioned in eu-central-1",
        status: "complete",
      },
      {
        title: "Ledger reconciled",
        time: "Dec 06",
        detail: "Included in Dec 08 payout batch",
        status: "complete",
      },
    ],
  },
];

export const INITIAL_ACTIVITY: readonly ActivityEvent[] = [
  {
    id: "evt-1",
    title: "SEPA Instant batch cleared",
    time: "12m ago",
    dateTime: "2026-12-09T11:48",
    description: "19 merchant settlements reconciled cleanly ($14,280.00).",
    badge: "Settled",
    status: "complete",
  },
  {
    id: "evt-2",
    title: "Webhook invoice.paid delivered",
    time: "28m ago",
    dateTime: "2026-12-09T11:32",
    description: "api.atelier-nord.fr responded 200 OK in 42 ms.",
    badge: "200 OK",
    status: "complete",
  },
  {
    id: "evt-3",
    title: "Clearing ORD-4828 with Visa",
    time: "Now",
    dateTime: "2026-12-09T11:15",
    description: "HarborGrid KK usage top-up ($320.00) awaiting network capture.",
    badge: "Processing",
    status: "current",
  },
  {
    id: "evt-4",
    title: "Scheduled bank payout PO-9021",
    time: "Dec 11",
    dateTime: "2026-12-11T08:00",
    description: "$18,420.00 queued for Deutsche Bank ••4821.",
    badge: "Scheduled",
    status: "upcoming",
  },
];

export const TOP_ACCOUNTS: readonly TopAccount[] = [
  {
    id: "acc-1",
    name: "RheinWerk GmbH",
    contact: "Anja Lindner",
    email: "anja@rheinwerk.de",
    initials: "RW",
    plan: "Enterprise",
    mrr: "$4,820",
    ltv: "$57,840",
    seatsUsed: 22,
    seatsTotal: 25,
    renewal: "Apr 01, 2027",
    health: 96,
    region: "Frankfurt, DE",
  },
  {
    id: "acc-2",
    name: "Atelier Nord SAS",
    contact: "Claire Dubois",
    email: "claire@atelier-nord.fr",
    initials: "AN",
    plan: "Growth Annual",
    mrr: "$2,940",
    ltv: "$35,280",
    seatsUsed: 11,
    seatsTotal: 15,
    renewal: "Dec 09, 2027",
    health: 92,
    region: "Paris, FR",
  },
  {
    id: "acc-3",
    name: "VeloxPay Sp. z o.o.",
    contact: "Tomasz Kowalski",
    email: "tomasz@veloxpay.pl",
    initials: "VP",
    plan: "Scale",
    mrr: "$2,190",
    ltv: "$21,900",
    seatsUsed: 12,
    seatsTotal: 12,
    renewal: "Feb 15, 2027",
    health: 89,
    region: "Warsaw, PL",
  },
  {
    id: "acc-4",
    name: "Solaris Ops SL",
    contact: "Mateo Alvarez",
    email: "mateo@solarisops.es",
    initials: "SO",
    plan: "Growth Annual",
    mrr: "$1,640",
    ltv: "$19,680",
    seatsUsed: 7,
    seatsTotal: 10,
    renewal: "Dec 06, 2027",
    health: 94,
    region: "Madrid, ES",
  },
  {
    id: "acc-5",
    name: "FjordData AB",
    contact: "David Lindqvist",
    email: "david@fjorddata.se",
    initials: "FD",
    plan: "Growth Monthly",
    mrr: "$1,180",
    ltv: "$10,620",
    seatsUsed: 6,
    seatsTotal: 10,
    renewal: "Jan 07, 2027",
    health: 84,
    region: "Stockholm, SE",
  },
];

export const PAYOUTS_DATA: readonly PayoutRow[] = [
  {
    id: "PO-9021",
    destination: "Deutsche Bank · DE89 ••4821",
    rail: "SEPA Instant",
    status: "Scheduled",
    arrival: "Dec 11, 2026",
    gross: "$19,510.00",
    fees: "-$1,090.00",
    net: "$18,420.00",
  },
  {
    id: "PO-9020",
    destination: "Deutsche Bank · DE89 ••4821",
    rail: "SEPA Instant",
    status: "In transit",
    arrival: "Dec 09, 2026",
    gross: "$15,820.00",
    fees: "-$886.00",
    net: "$14,934.00",
  },
  {
    id: "PO-9019",
    destination: "Deutsche Bank · DE89 ••4821",
    rail: "SEPA Instant",
    status: "Settled",
    arrival: "Dec 05, 2026",
    gross: "$22,140.00",
    fees: "-$1,240.00",
    net: "$20,900.00",
  },
  {
    id: "PO-9018",
    destination: "BNP Paribas · FR76 ••3108",
    rail: "SEPA Credit",
    status: "Settled",
    arrival: "Dec 01, 2026",
    gross: "$18,640.00",
    fees: "-$1,044.00",
    net: "$17,596.00",
  },
];

export const INITIAL_WEBHOOKS: readonly WebhookEndpoint[] = [
  {
    id: "wh-1",
    url: "https://api.atelier-nord.fr/webhooks/kestrel",
    events: ["invoice.paid", "payout.settled", "dispute.created"],
    status: "Healthy",
    successRate: 99.8,
    avgLatency: "42 ms",
    lastDelivery: "28m ago",
  },
  {
    id: "wh-2",
    url: "https://ledger.kestrel.app/hooks/reconcile",
    events: ["charge.captured", "refund.settled"],
    status: "Healthy",
    successRate: 100,
    avgLatency: "19 ms",
    lastDelivery: "12m ago",
  },
  {
    id: "wh-3",
    url: "https://erp.rheinwerk.de/v2/events/billing",
    events: ["invoice.finalized", "subscription.updated"],
    status: "Degraded",
    successRate: 94.2,
    avgLatency: "318 ms",
    lastDelivery: "1h ago",
  },
];

export const INITIAL_API_KEYS: readonly ApiKeyRecord[] = [
  {
    id: "key-1",
    name: "EU Checkout Production",
    prefix: "pk_live_",
    masked: "pk_live_98f2••••••••••••4a1c",
    secret: "pk_live_EXAMPLEONLY",
    scope: "checkout:write, orders:read",
    lastUsed: "2 minutes ago",
    created: "Oct 14, 2026",
  },
  {
    id: "key-2",
    name: "Ledger Reconciliation Worker",
    prefix: "sk_live_",
    masked: "sk_live_41b0••••••••••••9e7f",
    secret: "sk_live_EXAMPLEONLY",
    scope: "ledger:read, payouts:read",
    lastUsed: "14 minutes ago",
    created: "Sep 02, 2026",
  },
  {
    id: "key-3",
    name: "Sandbox CI Runner",
    prefix: "sk_test_",
    masked: "sk_test_7d3a••••••••••••0c2b",
    secret: "sk_test_EXAMPLEONLY",
    scope: "all:sandbox",
    lastUsed: "3 hours ago",
    created: "Nov 18, 2026",
  },
];

export const INITIAL_NOTIFICATIONS: readonly DashboardNotification[] = [
  {
    id: "n-1",
    title: "SEPA payout PO-9021 scheduled",
    detail: "$18,420.00 queued for Dec 11 arrival at Deutsche Bank ••4821.",
    time: "12m ago",
    unread: true,
  },
  {
    id: "n-2",
    title: "Webhook latency spike on RheinWerk",
    detail: "Average response time reached 318 ms over the last hour.",
    time: "41m ago",
    unread: true,
  },
  {
    id: "n-3",
    title: "ORD-4829 settled",
    detail: "Atelier Nord SAS renewed Growth Annual ($1,440.00).",
    time: "2h ago",
    unread: false,
  },
];

export type NavGroup = {
  title: string;
  items: readonly { id: DashboardNavId; label: string }[];
};

export const NAV_GROUPS: readonly NavGroup[] = [
  {
    title: "Workspace",
    items: [
      { id: "overview", label: "Overview" },
      { id: "analytics", label: "Analytics" },
      { id: "orders", label: "Orders" },
      { id: "customers", label: "Customers" },
      { id: "payouts", label: "Payouts" },
    ],
  },
  {
    title: "Developers",
    items: [
      { id: "webhooks", label: "Webhooks" },
      { id: "api-keys", label: "API keys" },
    ],
  },
];
