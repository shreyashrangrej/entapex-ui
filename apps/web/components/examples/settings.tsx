"use client";

import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { type ReactNode, useEffect, useState } from "react";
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
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from "@/components/kit/password-input";
import { Radio, RadioGroup } from "@/components/kit/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/kit/select";
import { Switch } from "@/components/kit/switch";
import { Textarea } from "@/components/kit/textarea";
import { toast } from "@/components/kit/toast";
import { cn } from "@/lib/utils";

const SECTIONS = ["Profile", "Account", "Notifications", "Appearance"] as const;
type Section = (typeof SECTIONS)[number];

const TIMEZONES = [
  { value: "europe/lisbon", label: "Lisbon (GMT+0)" },
  { value: "europe/berlin", label: "Berlin (GMT+1)" },
  { value: "america/new_york", label: "New York (GMT−5)" },
  { value: "america/los_angeles", label: "Los Angeles (GMT−8)" },
  { value: "asia/tokyo", label: "Tokyo (GMT+9)" },
];
const LANGUAGES = [
  { value: "en", label: "English" },
  { value: "de", label: "Deutsch" },
  { value: "pt", label: "Português" },
  { value: "ja", label: "日本語" },
];
const WEEK_STARTS = [
  { value: "monday", label: "Monday" },
  { value: "sunday", label: "Sunday" },
];

const save = (what: string) => () =>
  new Promise((resolve) => setTimeout(resolve, 900)).then(() => toast(`${what} saved`));

export function SettingsExample() {
  const [section, setSection] = useState<Section>("Profile");

  return (
    <div className="flex min-h-[44rem] flex-col">
      <header className="flex flex-col gap-1 border-b p-4 sm:px-8 sm:py-6">
        <h2 className="font-semibold text-2xl tracking-tight">Settings</h2>
        <p className="text-muted-foreground text-sm">
          Manage your profile and how Northwind works for you.
        </p>
      </header>
      <div className="grid flex-1 gap-6 p-4 sm:p-8 md:grid-cols-[11rem_1fr] md:gap-10">
        <nav aria-label="Settings" className="flex gap-1 overflow-x-auto md:flex-col">
          {SECTIONS.map((item) => (
            <button
              key={item}
              type="button"
              aria-current={section === item ? "page" : undefined}
              onClick={() => setSection(item)}
              className="flex min-h-(--item-h) shrink-0 items-center rounded-lg px-3 text-left text-muted-foreground text-sm transition-colors duration-150 hover:bg-accent hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-foreground"
            >
              {item}
            </button>
          ))}
        </nav>
        <div className="flex max-w-xl flex-col gap-8">
          {section === "Profile" && <Profile />}
          {section === "Account" && <Account />}
          {section === "Notifications" && <Notifications />}
          {section === "Appearance" && <Appearance />}
        </div>
      </div>
    </div>
  );
}

function Heading({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <h3 className="font-semibold text-lg tracking-tight">{title}</h3>
      <p className="text-muted-foreground text-sm">{children}</p>
    </div>
  );
}

function Profile() {
  return (
    <>
      <Heading title="Profile">This is how others see you across the workspace.</Heading>
      <div className="flex items-center gap-4">
        <Avatar className="size-14 text-base">
          <AvatarFallback>AR</AvatarFallback>
        </Avatar>
        <div className="flex flex-col gap-1.5">
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => toast("Photo picker opened")}>
              Upload photo
            </Button>
            <Button variant="ghost" size="sm">
              Remove
            </Button>
          </div>
          <p className="text-muted-foreground text-xs">PNG or JPG, at least 256 px square.</p>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field>
          <FieldLabel>Full name</FieldLabel>
          <Input defaultValue="Ana Ruiz" autoComplete="name" />
        </Field>
        <Field>
          <FieldLabel>Username</FieldLabel>
          <Input defaultValue="anaruiz" autoComplete="username" />
          <FieldDescription>northwind.io/@anaruiz</FieldDescription>
        </Field>
      </div>
      <Field>
        <FieldLabel>Bio</FieldLabel>
        <Textarea
          maxLength={160}
          defaultValue="Product designer on the payments team. Ask me about forms."
        />
        <FieldDescription>Up to 160 characters. Shown on your profile card.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Time zone</FieldLabel>
        <Select items={TIMEZONES} defaultValue="europe/lisbon">
          <SelectTrigger className="sm:w-72" />
          <SelectContent>
            {TIMEZONES.map((zone) => (
              <SelectItem key={zone.value} value={zone.value}>
                {zone.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <div className="flex justify-end border-t pt-6">
        <Button onClick={save("Profile")}>Save profile</Button>
      </div>
    </>
  );
}

function Account() {
  return (
    <>
      <Heading title="Account">Sign-in details and the language Northwind uses.</Heading>
      <Field>
        <FieldLabel>Email</FieldLabel>
        <Input type="email" defaultValue="ana@northwind.io" autoComplete="email" />
        <FieldDescription>We'll send a link to confirm a new address.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Language</FieldLabel>
        <Select items={LANGUAGES} defaultValue="en">
          <SelectTrigger className="sm:w-72" />
          <SelectContent>
            {LANGUAGES.map((language) => (
              <SelectItem key={language.value} value={language.value}>
                {language.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4">
        <div className="flex flex-col gap-0.5">
          <p className="font-medium text-sm">Password</p>
          <p className="text-muted-foreground text-sm">Last changed 4 months ago.</p>
        </div>
        <Dialog>
          <DialogTrigger className={buttonStyles({ variant: "outline", size: "sm" })}>
            Change password
          </DialogTrigger>
          <DialogContent>
            <div className="flex flex-col gap-2">
              <DialogTitle>Change password</DialogTitle>
              <DialogDescription>You'll stay signed in on this device.</DialogDescription>
            </div>
            <Field>
              <FieldLabel>Current password</FieldLabel>
              <PasswordInput autoComplete="current-password">
                <PasswordInputControl />
                <PasswordInputToggle />
              </PasswordInput>
            </Field>
            <Field>
              <FieldLabel>New password</FieldLabel>
              <PasswordInput autoComplete="new-password">
                <PasswordInputControl placeholder="At least 12 characters" />
                <PasswordInputToggle />
              </PasswordInput>
            </Field>
            <div className="flex justify-end gap-2">
              <DialogClose className={buttonStyles({ variant: "outline" })}>Cancel</DialogClose>
              <DialogClose className={buttonStyles()} onClick={() => toast("Password updated")}>
                Update password
              </DialogClose>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <div className="flex justify-end border-t pt-6">
        <Button onClick={save("Account")}>Save account</Button>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-destructive/30 p-4">
        <div className="flex flex-col gap-0.5">
          <p className="font-medium text-sm">Delete account</p>
          <p className="text-muted-foreground text-sm">
            Removes your profile and your access to every workspace.
          </p>
        </div>
        <AlertDialog>
          <AlertDialogTrigger
            className={buttonStyles({
              variant: "outline",
              size: "sm",
              className: "text-destructive hover:bg-destructive/10",
            })}
          >
            Delete account
          </AlertDialogTrigger>
          <AlertDialogContent>
            <div className="flex flex-col gap-2">
              <AlertDialogTitle>Delete your account?</AlertDialogTitle>
              <AlertDialogDescription>
                Your comments and files stay with your team, but your profile and sign-in go for
                good. This can't be undone.
              </AlertDialogDescription>
            </div>
            <div className="flex justify-end gap-2">
              <AlertDialogClose className={buttonStyles({ variant: "outline" })}>
                Keep account
              </AlertDialogClose>
              <AlertDialogClose
                className={buttonStyles({
                  className: "bg-destructive text-white hover:bg-destructive/90",
                })}
                onClick={() => toast("Not really", { description: "This is only an example." })}
              >
                Delete account
              </AlertDialogClose>
            </div>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </>
  );
}

const ALERTS = [
  { label: "Comments", detail: "Replies to threads you're in.", on: true },
  { label: "Mentions", detail: "When someone writes your @name.", on: true },
  { label: "Assigned to you", detail: "Tasks and reviews that land on your plate.", on: true },
  { label: "Weekly digest", detail: "A Monday summary of your team's week.", on: false },
  { label: "Product news", detail: "New features, about once a month.", on: false },
];

function Notifications() {
  return (
    <>
      <Heading title="Notifications">Choose what reaches your inbox, and how often.</Heading>
      <ul className="divide-y rounded-xl border">
        {ALERTS.map((alert) => (
          <li key={alert.label}>
            <label className="flex items-center justify-between gap-6 p-4">
              <span className="flex flex-col gap-0.5">
                <span className="font-medium text-sm">{alert.label}</span>
                <span className="text-muted-foreground text-sm">{alert.detail}</span>
              </span>
              <Switch defaultChecked={alert.on} />
            </label>
          </li>
        ))}
      </ul>
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 font-medium text-sm">Email me</legend>
        <RadioGroup aria-label="Email me" defaultValue="hourly" className="gap-3">
          {[
            ["instant", "As it happens"],
            ["hourly", "In an hourly batch"],
            ["daily", "Once a day, at 9:00"],
          ].map(([value, label]) => (
            <label key={value} className="flex items-center gap-3 text-sm">
              <Radio value={value} />
              {label}
            </label>
          ))}
        </RadioGroup>
      </fieldset>
    </>
  );
}

const THEMES = [
  { value: "light", label: "Light", icon: SunIcon },
  { value: "dark", label: "Dark", icon: MoonIcon },
  { value: "system", label: "System", icon: MonitorIcon },
];

function Appearance() {
  const { theme, setTheme } = useTheme();
  // The theme is only known in the browser; render no choice until then.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <>
      <Heading title="Appearance">
        This changes the whole site, so you can try it right here.
      </Heading>
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 font-medium text-sm">Theme</legend>
        <RadioGroup
          aria-label="Theme"
          value={mounted ? (theme ?? "system") : null}
          onValueChange={(value) => value && setTheme(String(value))}
          className="grid grid-cols-3 gap-3"
        >
          {THEMES.map((option) => (
            <label
              key={option.value}
              className={cn(
                "flex cursor-pointer flex-col items-center gap-2 rounded-xl border bg-card p-4 text-sm transition-colors duration-150 hover:bg-accent",
                "has-data-checked:border-brand has-data-checked:bg-brand-soft/40 has-focus-visible:ring-2 has-focus-visible:ring-brand/40",
              )}
            >
              <option.icon aria-hidden="true" className="size-5 text-muted-foreground" />
              {option.label}
              <Radio value={option.value} className="sr-only" />
            </label>
          ))}
        </RadioGroup>
      </fieldset>
      <Field>
        <FieldLabel>Start the week on</FieldLabel>
        <Select items={WEEK_STARTS} defaultValue="monday">
          <SelectTrigger className="sm:w-72" />
          <SelectContent>
            {WEEK_STARTS.map((day) => (
              <SelectItem key={day.value} value={day.value}>
                {day.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <p className="text-muted-foreground text-sm">
        Sizes and corner radius follow the Customize menu in the site header.
      </p>
    </>
  );
}
