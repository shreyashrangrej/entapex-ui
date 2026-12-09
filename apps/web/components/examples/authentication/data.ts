export type AuthMode = "signin" | "signup";

export type AuthStep = "credentials" | "otp" | "verified";

export type ResidencyId = "eu" | "us" | "ap";

export type ResidencyOption = {
  id: ResidencyId;
  shortLabel: string;
  label: string;
  endpoint: string;
  latency: string;
  compliance: readonly string[];
};

export type OAuthProvider = {
  id: "github" | "google" | "passkey";
  label: string;
  shortLabel: string;
  demoEmail: string;
  methodLabel: string;
};

export const RESIDENCY_OPTIONS: readonly ResidencyOption[] = [
  {
    id: "eu",
    shortLabel: "EU Frankfurt",
    label: "Frankfurt (eu-central)",
    endpoint: "auth.eu-central.kestrel.app",
    latency: "14 ms",
    compliance: ["SOC 2 Type II", "ISO 27001", "GDPR", "PSD2 / 3DS2"],
  },
  {
    id: "us",
    shortLabel: "US Virginia",
    label: "Virginia (us-east)",
    endpoint: "auth.us-east.kestrel.app",
    latency: "18 ms",
    compliance: ["SOC 2 Type II", "ISO 27001", "PCI DSS 4.0", "FedRAMP Ready"],
  },
  {
    id: "ap",
    shortLabel: "AP Tokyo",
    label: "Tokyo (ap-northeast)",
    endpoint: "auth.ap-northeast.kestrel.app",
    latency: "22 ms",
    compliance: ["SOC 2 Type II", "ISO 27001", "APPI", "PCI DSS 4.0"],
  },
];

export const OAUTH_PROVIDERS: readonly OAuthProvider[] = [
  {
    id: "github",
    label: "Continue with GitHub",
    shortLabel: "GitHub",
    demoEmail: "nadia@kestrel.app",
    methodLabel: "GitHub OAuth",
  },
  {
    id: "google",
    label: "Continue with Google",
    shortLabel: "Google",
    demoEmail: "nadia.benali@kestrel.app",
    methodLabel: "Google Workspace",
  },
  {
    id: "passkey",
    label: "Sign in with Passkey / SSO",
    shortLabel: "Passkey",
    demoEmail: "nadia@kestrel.app",
    methodLabel: "WebAuthn Passkey",
  },
];

export const TEAM_SIZE_OPTIONS = [
  { value: "1-10", label: "1–10 people" },
  { value: "11-50", label: "11–50 people" },
  { value: "51-200", label: "51–200 people" },
  { value: "200+", label: "200+ enterprise" },
];

export const RECENT_VERIFICATIONS = [
  {
    id: "v1",
    actor: "Nadia Benali",
    initials: "NB",
    method: "Hardware key · YubiKey 5C",
    location: "Paris, FR",
    time: "2m ago",
  },
  {
    id: "v2",
    actor: "Tomasz Kowalski",
    initials: "TK",
    method: "Okta SAML 2.0 SSO",
    location: "Warsaw, PL",
    time: "18m ago",
  },
] as const;

export const AUTH_COPY = {
  workspace: "Kestrel",
  supportEmail: "security@kestrel.app",
  statusSummary: "EU, US & APAC auth clusters operational · 99.99% SLA",
  emailPlaceholder: "nadia@kestrel.app",
  namePlaceholder: "Nadia Benali",
  workspacePlaceholder: "atelier-nord",
  demoOtp: "482916",
} as const;
