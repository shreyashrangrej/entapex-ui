"use client";

import {
  AlertTriangleIcon,
  BellIcon,
  CheckIcon,
  CopyIcon,
  CreditCardIcon,
  DownloadIcon,
  EllipsisIcon,
  KeyRoundIcon,
  LaptopIcon,
  MoveHorizontalIcon,
  PlusIcon,
  SearchIcon,
  SendIcon,
  ShieldCheckIcon,
  SlidersHorizontalIcon,
  SmartphoneIcon,
  Trash2Icon,
  UserIcon,
  UsersIcon,
} from "lucide-react";
import { Fragment, useState } from "react";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/kit/alert-dialog";
import { Avatar, AvatarFallback } from "@/components/kit/avatar";
import { Button, buttonStyles } from "@/components/kit/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/kit/dialog";
import { Field, FieldDescription, FieldLabel, Input } from "@/components/kit/input";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/kit/menu";
import { Meter } from "@/components/kit/meter";
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputScrubArea,
  NumberInputScrubAreaCursor,
} from "@/components/kit/number-input";
import { Progress } from "@/components/kit/progress";
import { Radio, RadioGroup } from "@/components/kit/radio-group";
import { ScrollArea } from "@/components/kit/scroll-area";
import { SegmentedControl, SegmentedControlItem } from "@/components/kit/segmented-control";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/kit/select";
import { Separator } from "@/components/kit/separator";
import { Slider, SliderValue } from "@/components/kit/slider";
import { Switch } from "@/components/kit/switch";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/kit/tabs";
import { Textarea } from "@/components/kit/textarea";
import { toast } from "@/components/kit/toast";
import {
  createTokenInputController,
  TokenInput,
  TokenInputEditor,
  TokenInputToken,
  TokenInputTokenRemove,
  type TokenInputValue,
} from "@/components/kit/token-input";
import { cn } from "@/lib/utils";
import {
  type ActiveSession,
  ALL_SECTIONS,
  DEFAULT_NOTIFICATIONS,
  DEFAULT_PROFILE,
  DENSITY_OPTIONS,
  DIGEST_OPTIONS,
  FOCUS_SUGGESTIONS,
  INITIAL_SESSIONS,
  INITIAL_TEAM,
  INVOICES,
  LANGUAGES,
  NOTIFICATION_GROUPS,
  type NotificationKey,
  QUIET_HOURS,
  ROLE_OPTIONS,
  SECTION_GROUPS,
  type SettingsSection,
  type TeamMember,
  type TeamRole,
  TIMEZONES,
  WORKSPACE_INFO,
} from "./data";

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const SECTION_ICONS: Record<SettingsSection, typeof UserIcon> = {
  profile: UserIcon,
  notifications: BellIcon,
  appearance: SlidersHorizontalIcon,
  team: UsersIcon,
  security: ShieldCheckIcon,
  billing: CreditCardIcon,
  danger: AlertTriangleIcon,
};

const AVATAR_TONES = [
  { id: "brand", label: "Indigo", className: "bg-brand-soft text-brand-soft-foreground" },
  { id: "success", label: "Emerald", className: "bg-success-soft text-success-foreground" },
  { id: "neutral", label: "Slate", className: "bg-muted text-foreground" },
] as const;

const INITIAL_FOCUS_TOKENS: TokenInputValue = [
  { type: "topic", value: "settlements", label: "Settlements" },
  " ",
  { type: "topic", value: "sepa", label: "SEPA Instant" },
  " ",
  { type: "topic", value: "compliance", label: "Compliance" },
];

function initialsFrom(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "KB";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function SettingsScreen() {
  const [section, setSection] = useState<SettingsSection>("profile");
  const [savedNotice, setSavedNotice] = useState("All changes saved");

  // Profile state
  const [name, setName] = useState(DEFAULT_PROFILE.name);
  const [handle, setHandle] = useState(DEFAULT_PROFILE.handle);
  const [email, setEmail] = useState(DEFAULT_PROFILE.email);
  const [jobTitle, setJobTitle] = useState(DEFAULT_PROFILE.title);
  const [bio, setBio] = useState(DEFAULT_PROFILE.bio);
  const [timezone, setTimezone] = useState<string>(DEFAULT_PROFILE.timezone);
  const [language, setLanguage] = useState<string>(DEFAULT_PROFILE.language);
  const [weekStart, setWeekStart] = useState<"mon" | "sun">("mon");
  const [avatarTone, setAvatarTone] = useState<(typeof AVATAR_TONES)[number]["id"]>("brand");
  const [focusController] = useState(createTokenInputController);

  // Notifications state
  const [notifications, setNotifications] = useState<Record<NotificationKey, boolean>>(() => ({
    ...DEFAULT_NOTIFICATIONS,
  }));
  const [channelEmail, setChannelEmail] = useState(true);
  const [channelInApp, setChannelInApp] = useState(true);
  const [channelSlack, setChannelSlack] = useState(true);
  const [digestCadence, setDigestCadence] = useState("instant");
  const [quietHoursEnabled, setQuietHoursEnabled] = useState(true);
  const [quietFrom, setQuietFrom] = useState("21:00");
  const [quietTo, setQuietTo] = useState("08:00");

  // Appearance state
  const [density, setDensity] = useState<"comfortable" | "compact" | "spacious">("comfortable");
  const [startView, setStartView] = useState("overview");
  const [timeFormat, setTimeFormat] = useState<"24h" | "12h">("24h");
  const [fontScale, setFontScale] = useState<number>(100);
  const [tabularEverywhere, setTabularEverywhere] = useState(true);
  const [compactSidebar, setCompactSidebar] = useState(false);

  // Team state
  const [team, setTeam] = useState<TeamMember[]>(() => [...INITIAL_TEAM]);
  const [teamQuery, setTeamQuery] = useState("");
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<TeamRole>("Analyst");

  // Security state
  const [enforceSso, setEnforceSso] = useState(true);
  const [requireHardwareKey, setRequireHardwareKey] = useState(true);
  const [sessions, setSessions] = useState<ActiveSession[]>(() => [...INITIAL_SESSIONS]);

  // Billing state
  const [seats, setSeats] = useState<number>(12);

  // Danger zone state
  const [transferOwner, setTransferOwner] = useState("tomasz@kestrel.app");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [confirmSlug, setConfirmSlug] = useState("");

  const initials = initialsFrom(name);
  const toneClass =
    AVATAR_TONES.find((t) => t.id === avatarTone)?.className ?? AVATAR_TONES[0].className;

  const filteredTeam = team.filter((m) => {
    const q = teamQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      m.name.toLowerCase().includes(q) ||
      m.email.toLowerCase().includes(q) ||
      m.role.toLowerCase().includes(q)
    );
  });

  const extraSeats = Math.max(0, seats - 8);
  const monthlyEstimate = 290 + extraSeats * 24;
  const securityScore = 64 + (enforceSso ? 16 : 0) + (requireHardwareKey ? 12 : 0) + 4;

  function markDirty() {
    setSavedNotice("Unsaved edits");
  }

  function handleResetProfile() {
    setName(DEFAULT_PROFILE.name);
    setHandle(DEFAULT_PROFILE.handle);
    setEmail(DEFAULT_PROFILE.email);
    setJobTitle(DEFAULT_PROFILE.title);
    setBio(DEFAULT_PROFILE.bio);
    setTimezone(DEFAULT_PROFILE.timezone);
    setLanguage(DEFAULT_PROFILE.language);
    setSavedNotice("Profile reset");
    toast("Profile reset", { description: "Restored default account details." });
  }

  async function handleSaveProfile() {
    await wait(650);
    setSavedNotice("All changes saved");
    toast("Profile saved", {
      description: `Updated account details for ${name.trim() || DEFAULT_PROFILE.name}.`,
    });
  }

  async function handleSaveNotifications() {
    await wait(600);
    const enabledCount = Object.values(notifications).filter(Boolean).length;
    setSavedNotice("All changes saved");
    toast("Notification rules saved", {
      description: `${enabledCount} of ${Object.keys(notifications).length} alert triggers active (${digestCadence}).`,
    });
  }

  async function handleSaveAppearance() {
    await wait(600);
    setSavedNotice("All changes saved");
    toast("Appearance updated", {
      description: `Saved ${density} layout, ${fontScale}% scale, and ${timeFormat} clock.`,
    });
  }

  function handleInviteMember(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleaned = inviteEmail.trim().toLowerCase();
    if (!cleaned.includes("@")) return;
    const local = cleaned.split("@")[0].replace(/[._-]+/g, " ");
    const displayName = local.replace(/\b\w/g, (c) => c.toUpperCase());
    const member: TeamMember = {
      id: `m-${Date.now()}`,
      name: displayName,
      email: cleaned,
      initials: initialsFrom(displayName),
      role: inviteRole,
      mfa: false,
      status: "Invited",
      lastActive: "Invited just now",
    };
    setTeam((prev) => [member, ...prev]);
    setInviteEmail("");
    setInviteRole("Analyst");
    setInviteOpen(false);
    toast("Invitation sent", { description: `Invited ${cleaned} as ${inviteRole}.` });
  }

  function handleRevokeSession(session: ActiveSession) {
    setSessions((prev) => prev.filter((s) => s.id !== session.id));
    toast("Session revoked", { description: `Signed out ${session.device}.` });
  }

  async function handleApplySeats() {
    await wait(650);
    toast("Seat allocation updated", {
      description: `Updated Growth plan to ${seats} seats ($${monthlyEstimate}/mo).`,
    });
  }

  async function handleExportArchive() {
    await wait(800);
    toast("Archive queued", {
      description: "Full ledger export will arrive at nadia@kestrel.app shortly.",
    });
  }

  function handleConfirmDelete() {
    setDeleteDialogOpen(false);
    setConfirmSlug("");
    toast("Workspace deletion simulated", {
      description: `Confirmed deletion for ${WORKSPACE_INFO.slug}. No data was removed.`,
    });
  }

  return (
    <div className="flex min-h-[46rem] flex-col bg-background">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-card px-4 py-3.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand font-heading font-semibold text-brand-foreground text-sm"
          >
            K
          </span>
          <div className="min-w-0">
            <h2 className="truncate font-semibold text-base leading-tight tracking-tight">
              Account &amp; workspace settings
            </h2>
            <p className="truncate font-mono text-muted-foreground text-xs">
              {WORKSPACE_INFO.slug} · {jobTitle} · {WORKSPACE_INFO.plan}
            </p>
          </div>
        </div>
        <span
          className={cn(
            "inline-flex min-w-36 items-center justify-center gap-1.5 rounded-full border px-3 py-1 text-xs",
            savedNotice === "Unsaved edits"
              ? "border-brand/30 bg-brand-soft text-brand-soft-foreground"
              : "bg-background text-muted-foreground",
          )}
        >
          <CheckIcon
            aria-hidden="true"
            className={cn(
              "size-3.5",
              savedNotice === "Unsaved edits" ? "text-brand" : "text-success",
            )}
          />
          <span>{savedNotice}</span>
        </span>
      </div>

      <Tabs
        value={section}
        onValueChange={(next) => {
          if (ALL_SECTIONS.some((s) => s.id === next)) {
            setSection(next as SettingsSection);
          }
        }}
        className="flex flex-1 flex-col gap-0"
      >
        <div className="border-b bg-card px-3 py-2.5 md:hidden">
          <ScrollArea label="Settings sections" className="w-full">
            <TabsList aria-label="Settings sections" className="w-max">
              {ALL_SECTIONS.map((item) => (
                <TabsTab key={item.id} value={item.id} className="whitespace-nowrap px-2.5 text-xs">
                  {item.shortLabel}
                </TabsTab>
              ))}
            </TabsList>
          </ScrollArea>
        </div>

        <div className="grid flex-1 md:grid-cols-[15.5rem_minmax(0,1fr)]">
          <aside className="hidden flex-col gap-5 border-r bg-card p-3.5 md:flex">
            {SECTION_GROUPS.map((group) => (
              <div key={group.title} className="flex flex-col gap-1">
                <p className="px-2.5 pb-1 font-medium text-faint text-xs">{group.title}</p>
                <nav aria-label={`${group.title} settings`} className="flex flex-col gap-0.5">
                  {group.items.map((item) => {
                    const Icon = SECTION_ICONS[item.id];
                    const active = section === item.id;
                    const isDanger = item.id === "danger";
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-current={active ? "page" : undefined}
                        onClick={() => setSection(item.id)}
                        className={cn(
                          "flex min-h-(--item-h) w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left font-medium text-sm transition-colors duration-150",
                          active && !isDanger && "bg-brand-soft text-brand-soft-foreground",
                          active && isDanger && "bg-destructive/10 text-destructive",
                          !active &&
                            !isDanger &&
                            "text-muted-foreground hover:bg-accent hover:text-foreground",
                          !active &&
                            isDanger &&
                            "text-destructive/85 hover:bg-destructive/10 hover:text-destructive",
                        )}
                      >
                        <Icon aria-hidden="true" className="size-4 shrink-0" />
                        <span className="flex-1 truncate">{item.label}</span>
                        {item.id === "team" && (
                          <span className="rounded bg-muted px-1.5 py-0.25 font-mono text-[11px] text-muted-foreground tabular-nums">
                            {team.length}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>
            ))}

            <div className="mt-auto rounded-xl border bg-background p-3 text-xs">
              <Progress label="Security score" value={securityScore} className="gap-1.5" />
              <p className="mt-2 text-muted-foreground">Hardware 2FA &amp; SAML SSO active.</p>
            </div>
          </aside>

          <div className="min-w-0 p-(--surface-p) sm:p-6 lg:p-7">
            <div className="grid w-full">
              {/* 1. PROFILE */}
              <TabsPanel value="profile" className="col-start-1 row-start-1 flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold text-xl tracking-tight">Profile</h3>
                  <p className="text-muted-foreground text-sm">
                    Manage your public identity, domain focus tags, and regional preferences across
                    Kestrel.
                  </p>
                </div>

                <div className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,0.85fr)]">
                  <div className="flex flex-col gap-5 rounded-xl border bg-card p-(--surface-p) shadow-xs sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex min-w-0 items-center gap-4">
                        <Avatar className="size-14 ring-0">
                          <AvatarFallback className={cn("font-semibold text-base", toneClass)}>
                            {initials}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="truncate font-semibold text-base">
                              {name.trim() || DEFAULT_PROFILE.name}
                            </p>
                            <span className="rounded-md bg-success-soft px-2 py-0.5 font-mono text-[11px] text-success-foreground">
                              Verified
                            </span>
                          </div>
                          <p className="truncate font-mono text-muted-foreground text-xs">
                            @{handle} · {email}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <fieldset
                          aria-label="Avatar tone"
                          className="flex items-center gap-1 rounded-lg border bg-background p-1"
                        >
                          {AVATAR_TONES.map((tone) => (
                            <button
                              key={tone.id}
                              type="button"
                              onClick={() => {
                                setAvatarTone(tone.id);
                                markDirty();
                              }}
                              className={cn(
                                "rounded-md px-2 py-1 text-xs transition-colors",
                                avatarTone === tone.id
                                  ? "bg-card font-medium text-foreground shadow-xs"
                                  : "text-muted-foreground hover:text-foreground",
                              )}
                            >
                              {tone.label}
                            </button>
                          ))}
                        </fieldset>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            toast("Avatar synced", {
                              description: `Using monogram "${initials}" across audit logs.`,
                            })
                          }
                        >
                          Sync initials
                        </Button>
                      </div>
                    </div>

                    <Separator />

                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field name="profile-name">
                        <FieldLabel>Full name</FieldLabel>
                        <Input
                          value={name}
                          onValueChange={(value) => {
                            setName(value);
                            markDirty();
                          }}
                          autoComplete="name"
                        />
                      </Field>

                      <Field name="profile-handle">
                        <FieldLabel>Display handle</FieldLabel>
                        <Input
                          value={handle}
                          onValueChange={(value) => {
                            setHandle(value);
                            markDirty();
                          }}
                        />
                      </Field>

                      <Field name="profile-email">
                        <FieldLabel>Work email</FieldLabel>
                        <Input
                          type="email"
                          value={email}
                          onValueChange={(value) => {
                            setEmail(value);
                            markDirty();
                          }}
                          autoComplete="email"
                        />
                      </Field>

                      <Field name="profile-title">
                        <FieldLabel>Role / job title</FieldLabel>
                        <Input
                          value={jobTitle}
                          onValueChange={(value) => {
                            setJobTitle(value);
                            markDirty();
                          }}
                        />
                      </Field>
                    </div>

                    <Field name="profile-bio">
                      <FieldLabel>Bio</FieldLabel>
                      <Textarea
                        maxLength={240}
                        value={bio}
                        onValueChange={(value) => {
                          setBio(value);
                          markDirty();
                        }}
                      />
                      <FieldDescription className="flex items-center justify-between gap-3">
                        <span>Shown in workspace audit notes and team directory.</span>
                        <span className="shrink-0 whitespace-nowrap font-mono tabular-nums">
                          {bio.length} / 240
                        </span>
                      </FieldDescription>
                    </Field>

                    <Field name="profile-focus">
                      <FieldLabel>Focus areas</FieldLabel>
                      <TokenInput
                        controller={focusController}
                        defaultValue={INITIAL_FOCUS_TOKENS}
                        renderToken={(token) => (
                          <TokenInputToken>
                            {token.label}
                            <TokenInputTokenRemove />
                          </TokenInputToken>
                        )}
                      >
                        <TokenInputEditor
                          placeholder="Add operational areas…"
                          className="min-h-14"
                        />
                      </TokenInput>
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className="text-muted-foreground text-xs">Quick add:</span>
                        {FOCUS_SUGGESTIONS.map((item) => (
                          <Button
                            key={item.value}
                            variant="outline"
                            size="sm"
                            onMouseDown={(event) => event.preventDefault()}
                            onClick={() => {
                              focusController.insert([{ type: "topic", ...item }, " "]);
                              markDirty();
                            }}
                          >
                            + {item.label}
                          </Button>
                        ))}
                      </div>
                    </Field>

                    <Separator />

                    <div className="grid gap-4 sm:grid-cols-3">
                      <Field name="profile-timezone">
                        <FieldLabel>Timezone</FieldLabel>
                        <Select
                          items={TIMEZONES}
                          value={timezone}
                          onValueChange={(next) => {
                            if (next) {
                              setTimezone(next);
                              markDirty();
                            }
                          }}
                        >
                          <SelectTrigger />
                          <SelectContent>
                            {TIMEZONES.map((tz) => (
                              <SelectItem key={tz.value} value={tz.value}>
                                {tz.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </Field>

                      <Field name="profile-language">
                        <FieldLabel>Language</FieldLabel>
                        <Select
                          items={LANGUAGES}
                          value={language}
                          onValueChange={(next) => {
                            if (next) {
                              setLanguage(next);
                              markDirty();
                            }
                          }}
                        >
                          <SelectTrigger />
                          <SelectContent>
                            {LANGUAGES.map((lang) => (
                              <SelectItem key={lang.value} value={lang.value}>
                                {lang.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </Field>

                      <div className="flex flex-col gap-2">
                        <span className="font-medium text-sm">Week starts on</span>
                        <SegmentedControl
                          aria-label="Week starts on"
                          value={weekStart}
                          onValueChange={(next) => {
                            if (next === "mon" || next === "sun") {
                              setWeekStart(next);
                              markDirty();
                            }
                          }}
                        >
                          <SegmentedControlItem value="mon" className="flex-1 justify-center">
                            Monday
                          </SegmentedControlItem>
                          <SegmentedControlItem value="sun" className="flex-1 justify-center">
                            Sunday
                          </SegmentedControlItem>
                        </SegmentedControl>
                      </div>
                    </div>

                    <Separator />

                    <div className="flex flex-wrap items-center justify-end gap-2.5">
                      <Button variant="outline" onClick={handleResetProfile}>
                        Reset
                      </Button>
                      <Button
                        className="min-w-32"
                        pendingAnnouncement="Saving profile"
                        onClick={handleSaveProfile}
                      >
                        Save profile
                      </Button>
                    </div>
                  </div>

                  <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-3.5 rounded-xl border bg-card p-(--surface-p) shadow-xs sm:p-5">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-sm">Directory card preview</h4>
                        <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 font-mono text-[11px] text-success-foreground">
                          <span className="size-1.5 rounded-full bg-success" />
                          Online
                        </span>
                      </div>
                      <div className="flex items-center gap-3 rounded-xl border bg-background p-3.5">
                        <Avatar className="size-11 ring-0">
                          <AvatarFallback className={cn("font-semibold text-sm", toneClass)}>
                            {initials}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-sm">
                            {name.trim() || DEFAULT_PROFILE.name}
                          </p>
                          <p className="truncate text-muted-foreground text-xs">{jobTitle}</p>
                          <p className="mt-0.5 truncate font-mono text-[11px] text-faint">
                            {timezone}
                          </p>
                        </div>
                      </div>
                      <p className="text-muted-foreground text-xs leading-relaxed">{bio}</p>
                    </div>

                    <div className="flex flex-col gap-3 rounded-xl border bg-card p-(--surface-p) shadow-xs sm:p-5">
                      <h4 className="font-semibold text-sm">Connected sign-in methods</h4>
                      <div className="flex flex-col divide-y rounded-xl border bg-background text-xs">
                        {[
                          { name: "Google Workspace", meta: email, status: "Connected" },
                          {
                            name: "YubiKey 5C NFC",
                            meta: "Registered Oct 2026",
                            status: "Primary 2FA",
                          },
                          { name: "GitHub Enterprise", meta: "@nadia-benali", status: "Connected" },
                        ].map((conn) => (
                          <div
                            key={conn.name}
                            className="flex items-center justify-between gap-2 p-3"
                          >
                            <div className="min-w-0">
                              <p className="truncate font-medium text-foreground">{conn.name}</p>
                              <p className="truncate font-mono text-[11px] text-muted-foreground">
                                {conn.meta}
                              </p>
                            </div>
                            <span className="shrink-0 rounded-md bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                              {conn.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2.5 rounded-xl border bg-card p-(--surface-p) text-xs shadow-xs sm:p-5">
                      <h4 className="font-semibold text-sm">Workspace membership</h4>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Role</span>
                        <span className="font-medium text-foreground">Owner · Full ledger</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Data cluster</span>
                        <span className="font-mono text-foreground">{WORKSPACE_INFO.region}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Member since</span>
                        <span className="font-mono text-foreground">{WORKSPACE_INFO.created}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsPanel>

              {/* 2. NOTIFICATIONS */}
              <TabsPanel
                value="notifications"
                className="col-start-1 row-start-1 flex flex-col gap-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-semibold text-xl tracking-tight">Notifications</h3>
                    <p className="text-muted-foreground text-sm">
                      Configure delivery channels, quiet hours, and alert triggers for {email}.
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      toast("Test notification dispatched", {
                        description: `Delivered sample alert to ${email} and #ops-alerts.`,
                      })
                    }
                  >
                    <SendIcon aria-hidden="true" />
                    <span>Send test alert</span>
                  </Button>
                </div>

                <div className="grid gap-5 lg:grid-cols-2">
                  <div className="flex flex-col gap-4 rounded-xl border bg-card p-(--surface-p) shadow-xs sm:p-5">
                    <h4 className="font-medium text-muted-foreground text-xs">Delivery channels</h4>
                    <div className="flex flex-col gap-3.5">
                      {[
                        {
                          id: "email",
                          label: "Email notifications",
                          detail: email,
                          checked: channelEmail,
                          set: setChannelEmail,
                        },
                        {
                          id: "inapp",
                          label: "In-app activity feed",
                          detail: "Header bell & badge counts",
                          checked: channelInApp,
                          set: setChannelInApp,
                        },
                        {
                          id: "slack",
                          label: "Slack webhook (#ops-alerts)",
                          detail: "Real-time dispute & payout pings",
                          checked: channelSlack,
                          set: setChannelSlack,
                        },
                      ].map((ch, idx) => (
                        <Fragment key={ch.id}>
                          {idx > 0 && <Separator />}
                          <label className="flex cursor-pointer items-center justify-between gap-4">
                            <span className="min-w-0">
                              <span className="block font-medium text-sm">{ch.label}</span>
                              <span className="block truncate text-muted-foreground text-xs">
                                {ch.detail}
                              </span>
                            </span>
                            <Switch
                              checked={ch.checked}
                              onCheckedChange={(v) => {
                                ch.set(v);
                                markDirty();
                              }}
                            />
                          </label>
                        </Fragment>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 rounded-xl border bg-card p-(--surface-p) shadow-xs sm:p-5">
                    <h4 className="font-medium text-muted-foreground text-xs">
                      Digest cadence &amp; quiet hours
                    </h4>
                    <RadioGroup
                      aria-label="Digest cadence"
                      value={digestCadence}
                      onValueChange={(next) => {
                        if (next) {
                          setDigestCadence(next);
                          markDirty();
                        }
                      }}
                      className="gap-2"
                    >
                      {DIGEST_OPTIONS.map((opt) => (
                        <label
                          key={opt.value}
                          className="flex cursor-pointer items-center gap-3 rounded-lg border bg-background px-3 py-2 text-xs transition-colors hover:bg-accent has-data-checked:border-brand has-data-checked:bg-brand-soft/40"
                        >
                          <Radio value={opt.value} />
                          <span>
                            <span className="block font-medium text-foreground text-sm">
                              {opt.name}
                            </span>
                            <span className="text-muted-foreground">{opt.detail}</span>
                          </span>
                        </label>
                      ))}
                    </RadioGroup>

                    <Separator />

                    <div className="flex flex-col gap-3">
                      <label className="flex cursor-pointer items-center justify-between gap-4">
                        <span className="font-medium text-sm">Quiet hours (local time)</span>
                        <Switch
                          checked={quietHoursEnabled}
                          onCheckedChange={(v) => {
                            setQuietHoursEnabled(v);
                            markDirty();
                          }}
                        />
                      </label>
                      <div className="grid grid-cols-2 gap-2.5">
                        <Select
                          items={QUIET_HOURS}
                          value={quietFrom}
                          disabled={!quietHoursEnabled}
                          onValueChange={(v) => {
                            if (v) {
                              setQuietFrom(v);
                              markDirty();
                            }
                          }}
                        >
                          <SelectTrigger aria-label="Quiet hours start" />
                          <SelectContent>
                            {QUIET_HOURS.map((t) => (
                              <SelectItem key={t.value} value={t.value}>
                                From {t.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Select
                          items={QUIET_HOURS}
                          value={quietTo}
                          disabled={!quietHoursEnabled}
                          onValueChange={(v) => {
                            if (v) {
                              setQuietTo(v);
                              markDirty();
                            }
                          }}
                        >
                          <SelectTrigger aria-label="Quiet hours end" />
                          <SelectContent>
                            {QUIET_HOURS.map((t) => (
                              <SelectItem key={t.value} value={t.value}>
                                Until {t.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-5 lg:grid-cols-2">
                  {NOTIFICATION_GROUPS.map((group) => (
                    <div
                      key={group.title}
                      className="flex flex-col rounded-xl border bg-card p-(--surface-p) shadow-xs sm:p-5"
                    >
                      <h4 className="mb-3 font-medium text-muted-foreground text-xs">
                        {group.title}
                      </h4>
                      <div className="flex flex-col">
                        {group.items.map((item, index) => (
                          <Fragment key={item.key}>
                            {index > 0 && <Separator className="my-3.5" />}
                            <label className="flex cursor-pointer items-center justify-between gap-5">
                              <span className="flex flex-col gap-0.5">
                                <span className="font-medium text-sm">{item.label}</span>
                                <span className="text-muted-foreground text-xs">
                                  {item.description}
                                </span>
                              </span>
                              <Switch
                                checked={notifications[item.key]}
                                onCheckedChange={(checked) => {
                                  setNotifications((prev) => ({ ...prev, [item.key]: checked }));
                                  markDirty();
                                }}
                              />
                            </label>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end">
                  <Button
                    className="min-w-40"
                    pendingAnnouncement="Saving notification rules"
                    onClick={handleSaveNotifications}
                  >
                    Save preferences
                  </Button>
                </div>
              </TabsPanel>

              {/* 3. APPEARANCE */}
              <TabsPanel value="appearance" className="col-start-1 row-start-1 flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold text-xl tracking-tight">Appearance</h3>
                  <p className="text-muted-foreground text-sm">
                    Tune workspace density, scale, and timestamp display—with a live surface preview
                    on the right.
                  </p>
                </div>

                <div className="grid gap-6 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
                  <div className="flex flex-col gap-5 rounded-xl border bg-card p-(--surface-p) shadow-xs sm:p-6">
                    <div className="flex flex-col gap-2.5">
                      <span className="font-medium text-sm">Workspace density</span>
                      <RadioGroup
                        aria-label="Workspace density"
                        value={density}
                        onValueChange={(next) => {
                          if (next === "comfortable" || next === "compact" || next === "spacious") {
                            setDensity(next);
                            markDirty();
                          }
                        }}
                        className="gap-2.5"
                      >
                        {DENSITY_OPTIONS.map((option) => (
                          <label
                            key={option.value}
                            className="flex cursor-pointer items-center gap-3 rounded-xl border bg-background p-3 transition-colors duration-150 hover:bg-accent has-data-checked:border-brand has-data-checked:bg-brand-soft/40"
                          >
                            <Radio value={option.value} />
                            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                              <span className="font-medium text-sm">{option.name}</span>
                              <span className="text-muted-foreground text-xs">{option.detail}</span>
                            </span>
                            <span className="shrink-0 font-mono text-muted-foreground text-xs">
                              {option.meta}
                            </span>
                          </label>
                        ))}
                      </RadioGroup>
                    </div>

                    <Separator />

                    <Slider
                      thumbLabel="Interface font scale"
                      min={90}
                      max={115}
                      step={5}
                      value={fontScale}
                      onValueChange={(next) => {
                        const val = Array.isArray(next) ? next[0] : next;
                        if (typeof val === "number") {
                          setFontScale(val);
                          markDirty();
                        }
                      }}
                    >
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">Ledger font scale</span>
                        <SliderValue className="font-mono">{`${fontScale}%`}</SliderValue>
                      </div>
                    </Slider>

                    <Separator />

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="flex flex-col gap-2">
                        <span className="font-medium text-sm">Default start view</span>
                        <SegmentedControl
                          aria-label="Default start view"
                          value={startView}
                          onValueChange={(next) => {
                            if (next) {
                              setStartView(next);
                              markDirty();
                            }
                          }}
                        >
                          <SegmentedControlItem value="overview">Overview</SegmentedControlItem>
                          <SegmentedControlItem value="orders">Orders</SegmentedControlItem>
                          <SegmentedControlItem value="analytics">Analytics</SegmentedControlItem>
                        </SegmentedControl>
                      </div>

                      <div className="flex flex-col gap-2">
                        <span className="font-medium text-sm">Time format</span>
                        <SegmentedControl
                          aria-label="Time format"
                          value={timeFormat}
                          onValueChange={(next) => {
                            if (next === "24h" || next === "12h") {
                              setTimeFormat(next);
                              markDirty();
                            }
                          }}
                        >
                          <SegmentedControlItem value="24h">24-hour</SegmentedControlItem>
                          <SegmentedControlItem value="12h">12-hour</SegmentedControlItem>
                        </SegmentedControl>
                      </div>
                    </div>

                    <Separator />

                    <div className="flex flex-col gap-3.5">
                      <label className="flex cursor-pointer items-center justify-between gap-5">
                        <span className="flex flex-col gap-0.5">
                          <span className="font-medium text-sm">Tabular figures in ledgers</span>
                          <span className="text-muted-foreground text-xs">
                            Align amounts, percentages, and IDs vertically.
                          </span>
                        </span>
                        <Switch
                          checked={tabularEverywhere}
                          onCheckedChange={(checked) => {
                            setTabularEverywhere(checked);
                            markDirty();
                          }}
                        />
                      </label>

                      <label className="flex cursor-pointer items-center justify-between gap-5">
                        <span className="flex flex-col gap-0.5">
                          <span className="font-medium text-sm">Compact navigation rail</span>
                          <span className="text-muted-foreground text-xs">
                            Show narrower sidebar labels on desktop screens.
                          </span>
                        </span>
                        <Switch
                          checked={compactSidebar}
                          onCheckedChange={(checked) => {
                            setCompactSidebar(checked);
                            markDirty();
                          }}
                        />
                      </label>
                    </div>

                    <div className="flex justify-end pt-1">
                      <Button
                        className="min-w-40"
                        pendingAnnouncement="Saving appearance"
                        onClick={handleSaveAppearance}
                      >
                        Save appearance
                      </Button>
                    </div>
                  </div>

                  {/* Live Appearance Preview Card */}
                  <div className="flex flex-col gap-3 rounded-xl border bg-card p-(--surface-p) shadow-xs sm:p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm">Live surface preview</span>
                      <span className="rounded-md bg-brand-soft px-2 py-0.5 font-mono text-[11px] text-brand-soft-foreground">
                        {density} · {fontScale}%
                      </span>
                    </div>
                    <p className="text-muted-foreground text-xs">
                      Start view: <span className="font-mono text-foreground">/{startView}</span>
                    </p>

                    <div
                      style={{ fontSize: `${fontScale}%` }}
                      className="flex flex-1 flex-col overflow-hidden rounded-xl border bg-background"
                    >
                      <div className="flex items-center justify-between border-b bg-card px-3 py-2 text-xs">
                        <span className="font-semibold">
                          {compactSidebar ? "K" : "Kestrel Ledger"}
                        </span>
                        <span className="font-mono text-muted-foreground tabular-nums">
                          {timeFormat === "24h" ? "14:30 CET" : "2:30 PM CET"}
                        </span>
                      </div>
                      <div className="divide-y">
                        {[
                          { id: "ORD-4829", label: "Atelier Nord", val: "$1,440.00", ok: true },
                          { id: "ORD-4828", label: "HarborGrid KK", val: "$320.00", ok: false },
                          { id: "ORD-4827", label: "VeloxPay", val: "$720.00", ok: true },
                          { id: "ORD-4825", label: "FjordData AB", val: "$149.00", ok: true },
                        ].map((row) => (
                          <div
                            key={row.id}
                            className={cn(
                              "flex items-center justify-between gap-2 px-3 text-xs",
                              density === "compact"
                                ? "py-1.5"
                                : density === "spacious"
                                  ? "py-3.5"
                                  : "py-2.5",
                            )}
                          >
                            <div className="min-w-0">
                              <span className="font-mono text-[0.85em] text-muted-foreground">
                                {row.id}
                              </span>
                              <p className="truncate font-medium">{row.label}</p>
                            </div>
                            <span
                              className={cn(
                                "shrink-0 font-mono font-semibold",
                                tabularEverywhere && "tabular-nums",
                                row.ok ? "text-foreground" : "text-brand",
                              )}
                            >
                              {row.val}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </TabsPanel>

              {/* 4. TEAM & ROLES */}
              <TabsPanel value="team" className="col-start-1 row-start-1 flex flex-col gap-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-semibold text-xl tracking-tight">Team &amp; roles</h3>
                    <p className="text-muted-foreground text-sm">
                      Manage workspace members, RBAC permissions, and seat utilization.
                    </p>
                  </div>

                  <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
                    <DialogTrigger className={buttonStyles({ size: "sm" })}>
                      <PlusIcon aria-hidden="true" />
                      <span>Invite member</span>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogTitle>Invite workspace member</DialogTitle>
                      <DialogDescription>
                        Send an SSO or email invitation to join {WORKSPACE_INFO.slug}.
                      </DialogDescription>
                      <form onSubmit={handleInviteMember} className="flex flex-col gap-4">
                        <Field name="invite-email">
                          <FieldLabel>Work email</FieldLabel>
                          <Input
                            type="email"
                            placeholder="teammate@kestrel.app"
                            value={inviteEmail}
                            onValueChange={setInviteEmail}
                          />
                        </Field>
                        <Field name="invite-role">
                          <FieldLabel>Role</FieldLabel>
                          <Select
                            items={[...ROLE_OPTIONS]}
                            value={inviteRole}
                            onValueChange={(next) => {
                              if (next) setInviteRole(next as TeamRole);
                            }}
                          >
                            <SelectTrigger />
                            <SelectContent>
                              {ROLE_OPTIONS.map((opt) => (
                                <SelectItem key={opt.value} value={opt.value}>
                                  {opt.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </Field>
                        <div className="flex justify-end gap-2">
                          <DialogClose className={buttonStyles({ variant: "outline" })}>
                            Cancel
                          </DialogClose>
                          <Button type="submit" disabled={!inviteEmail.includes("@")}>
                            Send invite
                          </Button>
                        </div>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="flex flex-col gap-2 rounded-xl border bg-card p-(--surface-p) shadow-xs sm:p-5">
                  <Progress
                    label={`Seat allocation (${team.length} of ${seats} seats used)`}
                    value={Math.min(100, Math.round((team.length / seats) * 100))}
                  />
                </div>

                <div className="flex flex-col overflow-hidden rounded-xl border bg-card shadow-xs">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b p-(--surface-p)">
                    <span className="font-medium text-sm tabular-nums">
                      Members ({filteredTeam.length})
                    </span>
                    <div className="relative w-full sm:w-60">
                      <SearchIcon
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-faint"
                      />
                      <Input
                        aria-label="Filter team members"
                        placeholder="Search by name or email…"
                        value={teamQuery}
                        onValueChange={setTeamQuery}
                        className="h-8 pl-8 text-xs"
                      />
                    </div>
                  </div>

                  <ScrollArea label="Team members table" className="w-full">
                    <table className="w-full min-w-[44rem] table-fixed border-collapse text-sm">
                      <thead className="border-b bg-muted/40 text-left text-muted-foreground text-xs">
                        <tr>
                          <th className="px-4 py-2.5 font-medium">Member</th>
                          <th className="w-36 px-3 py-2.5 font-medium">Role</th>
                          <th className="w-24 px-3 py-2.5 font-medium">2FA</th>
                          <th className="w-32 px-3 py-2.5 font-medium">Activity</th>
                          <th className="w-12 px-3 py-2.5 text-right font-medium">
                            <span className="sr-only">Actions</span>
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {filteredTeam.map((member) => (
                          <tr key={member.id} className="hover:bg-accent/40">
                            <td className="px-4 py-3">
                              <div className="flex min-w-0 items-center gap-2.5">
                                <Avatar className="size-8 ring-0">
                                  <AvatarFallback className="text-xs">
                                    {member.initials}
                                  </AvatarFallback>
                                </Avatar>
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2">
                                    <p className="truncate font-medium text-sm">{member.name}</p>
                                    {member.status === "Invited" && (
                                      <span className="rounded bg-brand-soft px-1.5 py-px font-mono text-[10px] text-brand-soft-foreground">
                                        Invited
                                      </span>
                                    )}
                                  </div>
                                  <p className="truncate text-muted-foreground text-xs">
                                    {member.email}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="px-3 py-2.5">
                              <Select
                                items={[...ROLE_OPTIONS]}
                                value={member.role}
                                onValueChange={(next) => {
                                  if (!next) return;
                                  setTeam((prev) =>
                                    prev.map((m) =>
                                      m.id === member.id ? { ...m, role: next as TeamRole } : m,
                                    ),
                                  );
                                  toast("Role updated", {
                                    description: `${member.name} is now ${next}.`,
                                  });
                                }}
                              >
                                <SelectTrigger
                                  aria-label={`Role for ${member.name}`}
                                  className="h-8 text-xs"
                                />
                                <SelectContent>
                                  {ROLE_OPTIONS.map((opt) => (
                                    <SelectItem key={opt.value} value={opt.value}>
                                      {opt.label}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </td>
                            <td className="px-3 py-3">
                              <span
                                className={cn(
                                  "rounded-md px-2 py-0.5 font-mono text-[11px]",
                                  member.mfa
                                    ? "bg-success-soft text-success-foreground"
                                    : "bg-muted text-muted-foreground",
                                )}
                              >
                                {member.mfa ? "Verified" : "Pending"}
                              </span>
                            </td>
                            <td className="px-3 py-3 font-mono text-muted-foreground text-xs">
                              {member.lastActive}
                            </td>
                            <td className="px-3 py-2 text-right">
                              <Menu
                                onAction={(value) => {
                                  if (value === "resend") {
                                    toast("Invite resent", {
                                      description: `Sent fresh link to ${member.email}.`,
                                    });
                                    return;
                                  }
                                  if (value === "remove") {
                                    setTeam((prev) => prev.filter((m) => m.id !== member.id));
                                    toast("Member removed", {
                                      description: `Revoked access for ${member.name}.`,
                                    });
                                  }
                                }}
                              >
                                <MenuTrigger
                                  aria-label={`Actions for ${member.name}`}
                                  className={buttonStyles({ variant: "ghost", size: "icon" })}
                                >
                                  <EllipsisIcon aria-hidden="true" />
                                </MenuTrigger>
                                <MenuContent align="end">
                                  <MenuItem value="resend">Resend invite email</MenuItem>
                                  <MenuItem
                                    value="remove"
                                    disabled={member.role === "Owner"}
                                    className="text-destructive"
                                  >
                                    Remove from workspace
                                  </MenuItem>
                                </MenuContent>
                              </Menu>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </ScrollArea>
                </div>
              </TabsPanel>

              {/* 5. API & SECURITY */}
              <TabsPanel value="security" className="col-start-1 row-start-1 flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold text-xl tracking-tight">API &amp; security</h3>
                  <p className="text-muted-foreground text-sm">
                    Enforce enterprise sign-in policies, rotate webhook secrets, and audit active
                    sessions.
                  </p>
                </div>

                <div className="flex flex-col gap-4 rounded-xl border bg-card p-(--surface-p) shadow-xs sm:p-6">
                  <Meter label="Workspace security posture" value={securityScore} max={100} />
                  <Separator />
                  <label className="flex cursor-pointer items-center justify-between gap-6">
                    <span className="flex flex-col gap-0.5">
                      <span className="font-medium text-sm">Enforce SAML 2.0 SSO</span>
                      <span className="text-muted-foreground text-xs">
                        Require Okta or Google Workspace authentication for all non-owner members.
                      </span>
                    </span>
                    <Switch checked={enforceSso} onCheckedChange={setEnforceSso} />
                  </label>
                  <Separator />
                  <label className="flex cursor-pointer items-center justify-between gap-6">
                    <span className="flex flex-col gap-0.5">
                      <span className="font-medium text-sm">
                        Require hardware passkey for payouts
                      </span>
                      <span className="text-muted-foreground text-xs">
                        Prompt for WebAuthn verification before modifying bank destinations.
                      </span>
                    </span>
                    <Switch checked={requireHardwareKey} onCheckedChange={setRequireHardwareKey} />
                  </label>
                </div>

                <div className="flex flex-col gap-3 rounded-xl border bg-card p-(--surface-p) shadow-xs sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h4 className="font-semibold text-sm">Webhook signing secret</h4>
                      <p className="text-muted-foreground text-xs">
                        Verify HMAC-SHA256 signatures on incoming Kestrel webhook payloads.
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        toast("Signing secret copied", {
                          description: "whsec_eu_92f4… copied to clipboard.",
                        })
                      }
                    >
                      <CopyIcon aria-hidden="true" />
                      <span>Copy secret</span>
                    </Button>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg border bg-background px-3 py-2 font-mono text-muted-foreground text-xs">
                    <KeyRoundIcon aria-hidden="true" className="size-3.5 text-brand" />
                    <span className="truncate">whsec_eu_92f4••••••••••••••••••••••8c1a</span>
                  </div>
                </div>

                <div className="flex flex-col gap-3 rounded-xl border bg-card p-(--surface-p) shadow-xs sm:p-6">
                  <h4 className="font-semibold text-sm">Active sessions ({sessions.length})</h4>
                  <div className="flex flex-col divide-y rounded-xl border bg-background">
                    {sessions.map((sess) => (
                      <div
                        key={sess.id}
                        className="flex flex-wrap items-center justify-between gap-3 p-3.5 text-xs"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="grid size-8 shrink-0 place-items-center rounded-lg border bg-card text-muted-foreground">
                            {sess.device.includes("iPhone") ? (
                              <SmartphoneIcon aria-hidden="true" className="size-4" />
                            ) : (
                              <LaptopIcon aria-hidden="true" className="size-4" />
                            )}
                          </span>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="truncate font-medium text-foreground text-sm">
                                {sess.device}
                              </p>
                              {sess.current && (
                                <span className="rounded bg-success-soft px-1.5 py-px font-mono text-[10px] text-success-foreground">
                                  Current
                                </span>
                              )}
                            </div>
                            <p className="truncate font-mono text-muted-foreground">
                              {sess.location} · {sess.ip} · {sess.lastSeen}
                            </p>
                          </div>
                        </div>
                        {!sess.current && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleRevokeSession(sess)}
                          >
                            Revoke
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </TabsPanel>

              {/* 6. BILLING */}
              <TabsPanel value="billing" className="col-start-1 row-start-1 flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold text-xl tracking-tight">Billing &amp; usage</h3>
                  <p className="text-muted-foreground text-sm">
                    Track real-time plan meters, scale seat count, and download monthly tax
                    invoices.
                  </p>
                </div>

                <div className="grid gap-5 lg:grid-cols-2">
                  <div className="flex flex-col justify-between gap-4 rounded-xl border bg-card p-(--surface-p) shadow-xs sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="rounded-md bg-brand-soft px-2 py-0.5 font-mono text-[11px] text-brand-soft-foreground">
                          Growth plan
                        </span>
                        <p className="mt-2 font-heading font-semibold text-3xl tracking-tight tabular-nums">
                          ${monthlyEstimate}
                          <span className="font-normal font-sans text-muted-foreground text-sm">
                            {" "}
                            / month
                          </span>
                        </p>
                        <p className="text-muted-foreground text-xs">
                          Includes 8 seats ($290) + $24 per additional seat.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 rounded-xl border bg-background p-4">
                      <NumberInput
                        value={seats}
                        min={8}
                        max={100}
                        onValueChange={(next) => {
                          if (typeof next === "number" && !Number.isNaN(next)) {
                            setSeats(next);
                          }
                        }}
                      >
                        <NumberInputScrubArea pixelsPerStep={6}>
                          <span className="font-medium text-xs">Licensed workspace seats</span>
                          <NumberInputScrubAreaCursor>
                            <MoveHorizontalIcon aria-hidden="true" />
                          </NumberInputScrubAreaCursor>
                        </NumberInputScrubArea>
                        <NumberInputGroup>
                          <NumberInputDecrement />
                          <NumberInputControl />
                          <NumberInputIncrement />
                        </NumberInputGroup>
                      </NumberInput>
                      <Button
                        className="w-full"
                        pendingAnnouncement="Updating seats"
                        onClick={handleApplySeats}
                      >
                        Apply {seats} seats (${monthlyEstimate}/mo)
                      </Button>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 rounded-xl border bg-card p-(--surface-p) shadow-xs sm:p-6">
                    <h4 className="font-semibold text-sm">Current cycle usage</h4>
                    <Meter label="API events (1.42M / 2.5M)" value={57} max={100} />
                    <Meter
                      label="Ledger archive storage"
                      value={48}
                      max={128}
                      format={{ style: "unit", unit: "gigabyte" }}
                    />
                    <Meter label="Webhook deliveries (84k / 150k)" value={56} max={100} />
                    <Separator />
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <CreditCardIcon
                          aria-hidden="true"
                          className="size-4 text-muted-foreground"
                        />
                        <span className="font-medium">Visa Corporate · •••• 4821</span>
                      </div>
                      <span className="font-mono text-muted-foreground">Exp 09/28</span>
                    </div>
                  </div>
                </div>

                <div className="overflow-hidden rounded-xl border bg-card shadow-xs">
                  <div className="border-b p-(--surface-p)">
                    <h4 className="font-semibold text-sm">Invoice history</h4>
                  </div>
                  <div className="divide-y">
                    {INVOICES.map((inv) => (
                      <div
                        key={inv.id}
                        className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs"
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-medium text-foreground">{inv.id}</span>
                          <span className="text-muted-foreground">{inv.date}</span>
                          <span className="hidden text-muted-foreground sm:inline">
                            · {inv.seats}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="rounded bg-success-soft px-2 py-0.5 font-medium text-success-foreground">
                            {inv.status}
                          </span>
                          <span className="font-mono font-semibold tabular-nums">{inv.amount}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              toast("Invoice downloaded", {
                                description: `Saved ${inv.id}.pdf (${inv.amount}).`,
                              })
                            }
                          >
                            <DownloadIcon aria-hidden="true" />
                            <span>PDF</span>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsPanel>

              {/* 7. DANGER ZONE */}
              <TabsPanel value="danger" className="col-start-1 row-start-1 flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold text-xl tracking-tight">Danger zone</h3>
                  <p className="text-muted-foreground text-sm">
                    Data export, ownership transfer, and irreversible actions for{" "}
                    <span className="font-mono text-foreground">{WORKSPACE_INFO.slug}</span>.
                  </p>
                </div>

                <div className="grid gap-3 rounded-xl border bg-card p-(--surface-p) text-sm shadow-xs sm:grid-cols-4 sm:p-5">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-muted-foreground text-xs">Workspace slug</span>
                    <span className="font-mono font-medium">{WORKSPACE_INFO.slug}</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-muted-foreground text-xs">Region</span>
                    <span className="font-medium">{WORKSPACE_INFO.region}</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-muted-foreground text-xs">Plan</span>
                    <span className="font-medium">{WORKSPACE_INFO.plan}</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-muted-foreground text-xs">Created</span>
                    <span className="font-mono font-medium">{WORKSPACE_INFO.created}</span>
                  </div>
                </div>

                <div className="grid gap-5 lg:grid-cols-2">
                  <div className="flex flex-col justify-between gap-4 rounded-xl border bg-card p-(--surface-p) shadow-xs sm:p-5">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-semibold text-base">Export full ledger archive</h4>
                      <p className="text-muted-foreground text-xs leading-relaxed">
                        Generate a signed JSON &amp; CSV bundle containing all{" "}
                        {WORKSPACE_INFO.ordersCount} historical settlements, audit events, and VAT
                        invoices.
                      </p>
                    </div>
                    <div>
                      <Button
                        variant="outline"
                        className="min-w-40"
                        pendingAnnouncement="Preparing export"
                        onClick={handleExportArchive}
                      >
                        <DownloadIcon
                          aria-hidden="true"
                          className="group-data-pending/button:hidden"
                        />
                        <span>Request archive</span>
                      </Button>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-4 rounded-xl border bg-card p-(--surface-p) shadow-xs sm:p-5">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-semibold text-base">Transfer ownership</h4>
                      <p className="text-muted-foreground text-xs leading-relaxed">
                        Hand primary billing and deletion privileges to another verified Admin.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Select
                        items={[
                          { value: "tomasz@kestrel.app", label: "Tomasz Kowalski (Admin)" },
                          { value: "claire@kestrel.app", label: "Claire Dubois (Admin)" },
                        ]}
                        value={transferOwner}
                        onValueChange={(next) => {
                          if (next) setTransferOwner(next);
                        }}
                      >
                        <SelectTrigger aria-label="New owner" className="min-w-48 flex-1" />
                        <SelectContent>
                          <SelectItem value="tomasz@kestrel.app">
                            Tomasz Kowalski (Admin)
                          </SelectItem>
                          <SelectItem value="claire@kestrel.app">Claire Dubois (Admin)</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button
                        variant="outline"
                        onClick={() =>
                          toast("Transfer request sent", {
                            description: `Sent ownership confirmation to ${transferOwner}.`,
                          })
                        }
                      >
                        Transfer
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-4 rounded-xl border border-destructive/40 bg-card p-(--surface-p) shadow-xs sm:p-6">
                  <div className="flex flex-col gap-1">
                    <h4 className="font-semibold text-base text-destructive">Delete workspace</h4>
                    <p className="text-muted-foreground text-sm">
                      Permanently remove{" "}
                      <span className="font-mono text-foreground">{WORKSPACE_INFO.slug}</span>,{" "}
                      <span className="tabular-nums">{WORKSPACE_INFO.ordersCount}</span> archived
                      orders, and{" "}
                      <span className="tabular-nums">{WORKSPACE_INFO.webhooksCount}</span> live
                      webhook endpoints. This action cannot be undone.
                    </p>
                  </div>

                  <div className="flex justify-start">
                    <AlertDialog
                      open={deleteDialogOpen}
                      onOpenChange={(open) => {
                        setDeleteDialogOpen(open);
                        if (!open) setConfirmSlug("");
                      }}
                    >
                      <AlertDialogTrigger
                        className={buttonStyles({
                          variant: "outline",
                          className:
                            "border-destructive/45 text-destructive hover:bg-destructive/10",
                        })}
                      >
                        <Trash2Icon aria-hidden="true" />
                        <span>Delete workspace</span>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <div className="flex flex-col gap-2">
                          <AlertDialogTitle>
                            Delete workspace {WORKSPACE_INFO.slug}?
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            All ledger records, API keys, and webhook endpoints will be permanently
                            erased. Type{" "}
                            <span className="font-mono font-medium text-foreground">
                              {WORKSPACE_INFO.slug}
                            </span>{" "}
                            to confirm.
                          </AlertDialogDescription>
                        </div>

                        <Field name="confirm-workspace-slug">
                          <FieldLabel>Workspace slug</FieldLabel>
                          <Input
                            autoComplete="off"
                            placeholder={WORKSPACE_INFO.slug}
                            value={confirmSlug}
                            onValueChange={setConfirmSlug}
                          />
                        </Field>

                        <div className="flex justify-end gap-2">
                          <AlertDialogClose className={buttonStyles({ variant: "outline" })}>
                            Cancel
                          </AlertDialogClose>
                          <Button
                            disabled={confirmSlug.trim() !== WORKSPACE_INFO.slug}
                            onClick={handleConfirmDelete}
                            className="bg-destructive text-primary-foreground hover:bg-destructive/90"
                          >
                            Delete permanently
                          </Button>
                        </div>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </TabsPanel>
            </div>
          </div>
        </div>
      </Tabs>
    </div>
  );
}
