"use client";

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircle2Icon,
  CheckIcon,
  CopyIcon,
  FingerprintIcon,
  GlobeIcon,
  HelpCircleIcon,
  KeyRoundIcon,
  LockKeyholeIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Avatar, AvatarFallback } from "@/components/kit/avatar";
import { Button, buttonStyles } from "@/components/kit/button";
import { Checkbox } from "@/components/kit/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/kit/dialog";
import { Field, FieldDescription, FieldError, FieldLabel, Input } from "@/components/kit/input";
import { Meter } from "@/components/kit/meter";
import {
  OTPInput,
  OTPInputGroup,
  OTPInputSeparator,
  OTPInputSlot,
} from "@/components/kit/otp-input";
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from "@/components/kit/password-input";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/kit/popover";
import { SegmentedControl, SegmentedControlItem } from "@/components/kit/segmented-control";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/kit/select";
import { Separator } from "@/components/kit/separator";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/kit/tabs";
import { toast } from "@/components/kit/toast";
import { cn } from "@/lib/utils";
import {
  AUTH_COPY,
  type AuthMode,
  type AuthStep,
  OAUTH_PROVIDERS,
  RECENT_VERIFICATIONS,
  RESIDENCY_OPTIONS,
  type ResidencyId,
  TEAM_SIZE_OPTIONS,
} from "./data";

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function GitHubMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-4 shrink-0">
      <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.53 2.865 8.372 6.839 9.728.5.094.682-.222.682-.493 0-.243-.009-.887-.014-1.741-2.782.619-3.369-1.375-3.369-1.375-.454-1.184-1.11-1.499-1.11-1.499-.908-.636.069-.623.069-.623 1.003.072 1.531 1.057 1.531 1.057.892 1.568 2.341 1.115 2.91.853.091-.663.349-1.115.635-1.371-2.22-.259-4.555-1.139-4.555-5.069 0-1.12.39-2.035 1.029-2.752-.103-.26-.446-1.302.098-2.715 0 0 .84-.276 2.75 1.051A9.36 9.36 0 0 1 12 6.844c.85.004 1.705.118 2.504.345 1.909-1.327 2.747-1.051 2.747-1.051.546 1.413.203 2.455.1 2.715.64.717 1.028 1.632 1.028 2.752 0 3.94-2.339 4.807-4.566 5.061.359.317.679.944.679 1.902 0 1.373-.012 2.481-.012 2.818 0 .274.18.592.688.492C19.138 20.621 22 16.782 22 12.253 22 6.59 17.523 2 12 2Z" />
    </svg>
  );
}

function GoogleMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-4 shrink-0">
      <path d="M21.805 10.023H12.2v3.955h5.52c-.238 1.274-.958 2.354-2.04 3.076v2.556h3.298c1.93-1.778 3.042-4.395 3.042-7.508 0-.715-.064-1.404-.215-2.079Z" />
      <path d="M12.2 22c2.757 0 5.069-.914 6.758-2.478l-3.298-2.556c-.914.613-2.084.975-3.46.975-2.662 0-4.916-1.798-5.72-4.214H3.07v2.637C4.749 19.698 8.21 22 12.2 22Z" />
      <path d="M6.48 13.727a5.975 5.975 0 0 1-.312-1.909c0-.664.114-1.309.312-1.91V7.272H3.07A9.97 9.97 0 0 0 2 11.818c0 1.613.386 3.139 1.07 4.546l3.41-2.637Z" />
      <path d="M12.2 5.695c1.5 0 2.845.516 3.903 1.527l2.928-2.928C17.265 2.646 14.953 1.636 12.2 1.636c-3.99 0-7.451 2.302-9.13 5.636l3.41 2.636c.804-2.415 3.058-4.213 5.72-4.213Z" />
    </svg>
  );
}

type FieldErrors = {
  name?: string;
  workspace?: string;
  email?: string;
  password?: string;
};

function evaluatePassword(password: string) {
  const checks = [
    { id: "len", label: "8+ characters", ok: password.length >= 8 },
    { id: "num", label: "One number", ok: /\d/.test(password) },
    { id: "upper", label: "Uppercase letter", ok: /[A-Z]/.test(password) },
    { id: "sym", label: "Special symbol", ok: /[^A-Za-z0-9]/.test(password) },
  ];
  const passed = checks.filter((c) => c.ok).length;
  const score = passed * 25;
  const strengthLabel =
    passed === 0
      ? "Empty"
      : passed === 1
        ? "Weak"
        : passed === 2
          ? "Fair"
          : passed === 3
            ? "Good"
            : "Strong";
  return { checks, score, strengthLabel };
}

export function AuthScreen() {
  const [mode, setMode] = useState<AuthMode>("signin");
  const [step, setStep] = useState<AuthStep>("credentials");
  const [residencyId, setResidencyId] = useState<ResidencyId>("eu");
  const [authMethod, setAuthMethod] = useState("Email + password");

  // Sign in state
  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");
  const [rememberDevice, setRememberDevice] = useState(true);
  const [signInErrors, setSignInErrors] = useState<FieldErrors>({});

  // Create account state
  const [fullName, setFullName] = useState("");
  const [workspaceSlug, setWorkspaceSlug] = useState("");
  const [teamSize, setTeamSize] = useState("11-50");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(true);
  const [signUpErrors, setSignUpErrors] = useState<FieldErrors>({});

  // Forgot password dialog state
  const [resetOpen, setResetOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");

  // OTP state
  const [submittedEmail, setSubmittedEmail] = useState<string>(AUTH_COPY.emailPlaceholder);
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [useRecovery, setUseRecovery] = useState(false);
  const [recoveryCode, setRecoveryCode] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);

  // Bridge Enter-key form submit to kit Button's onClick so Button enters its pending state.
  const signInBtnRef = useRef<HTMLButtonElement>(null);
  const signUpBtnRef = useRef<HTMLButtonElement>(null);
  const otpBtnRef = useRef<HTMLButtonElement>(null);
  const buttonClickHandledRef = useRef(false);

  const residency =
    RESIDENCY_OPTIONS.find((item) => item.id === residencyId) ?? RESIDENCY_OPTIONS[0];
  const passwordEval = evaluatePassword(signUpPassword);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const id = window.setInterval(() => {
      setResendCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [resendCooldown]);

  function markButtonHandled() {
    buttonClickHandledRef.current = true;
    queueMicrotask(() => {
      buttonClickHandledRef.current = false;
    });
  }

  function handleSignInClick() {
    markButtonHandled();
    const nextErrors: FieldErrors = {};
    const trimmedEmail = signInEmail.trim();
    if (!trimmedEmail) {
      nextErrors.email = "Enter your work email address.";
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = "Enter a valid email address, such as nadia@kestrel.app.";
    }
    if (!signInPassword) {
      nextErrors.password = "Enter your password.";
    } else if (signInPassword.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setSignInErrors(nextErrors);
      return;
    }

    setSignInErrors({});
    setAuthMethod("Email + password");
    return wait(900).then(() => {
      setSubmittedEmail(trimmedEmail);
      setOtp("");
      setOtpError("");
      setUseRecovery(false);
      setRecoveryCode("");
      setStep("otp");
    });
  }

  function handleSignUpClick() {
    markButtonHandled();
    const nextErrors: FieldErrors = {};
    const trimmedName = fullName.trim();
    const trimmedEmail = signUpEmail.trim();

    if (!trimmedName) {
      nextErrors.name = "Enter your full name.";
    }
    if (!trimmedEmail) {
      nextErrors.email = "Enter your work email address.";
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = "Enter a valid email address, such as nadia@kestrel.app.";
    }
    if (!signUpPassword) {
      nextErrors.password = "Choose a password for your account.";
    } else if (signUpPassword.length < 8 || !/\d/.test(signUpPassword)) {
      nextErrors.password = "Use at least 8 characters including one number.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setSignUpErrors(nextErrors);
      return;
    }

    setSignUpErrors({});
    setAuthMethod("Workspace onboarding");
    return wait(900).then(() => {
      setSubmittedEmail(trimmedEmail);
      setOtp("");
      setOtpError("");
      setUseRecovery(false);
      setRecoveryCode("");
      setStep("otp");
    });
  }

  function handleOAuthClick(provider: (typeof OAUTH_PROVIDERS)[number]) {
    setAuthMethod(provider.methodLabel);
    return wait(750).then(() => {
      setSubmittedEmail(provider.demoEmail);
      setOtp("");
      setOtpError("");
      setUseRecovery(false);
      setStep(provider.id === "passkey" ? "verified" : "otp");
      toast(
        provider.id === "passkey" ? "Passkey verified" : `Connected with ${provider.shortLabel}`,
        {
          description:
            provider.id === "passkey"
              ? `Signed in with hardware passkey for ${provider.demoEmail}.`
              : `Enter the verification code sent to ${provider.demoEmail}.`,
        },
      );
    });
  }

  function handleVerifyClick() {
    markButtonHandled();
    if (useRecovery) {
      if (recoveryCode.trim().length < 8) {
        setOtpError("Enter a valid recovery code (e.g. KEST-9204-881A).");
        return;
      }
      setOtpError("");
      return wait(700).then(() => {
        setStep("verified");
        toast("Recovered session", {
          description: `Verified with backup key for ${submittedEmail}.`,
        });
      });
    }

    if (otp.length < 6) {
      setOtpError("Enter all 6 digits from your verification email.");
      return;
    }
    if (otp === "000000") {
      return wait(500).then(() => {
        setOtpError("That code has expired. Request a new code below.");
      });
    }
    setOtpError("");
    return wait(750).then(() => {
      setStep("verified");
      toast(mode === "signin" ? "Signed in" : "Account created", {
        description: `Verified session for ${submittedEmail}.`,
      });
    });
  }

  function handleResendCode() {
    return wait(500).then(() => {
      setOtpError("");
      setResendCooldown(30);
      toast("Verification code resent", {
        description: `Sent a fresh 6-digit code to ${submittedEmail}.`,
      });
    });
  }

  async function handleResetSubmit() {
    const target = resetEmail.trim() || signInEmail.trim() || AUTH_COPY.emailPlaceholder;
    await wait(600);
    setResetOpen(false);
    setResetEmail("");
    toast("Recovery link sent", {
      description: `Check ${target} for a 15-minute password reset link.`,
    });
  }

  function resetFlow() {
    setStep("credentials");
    setOtp("");
    setOtpError("");
    setUseRecovery(false);
    setRecoveryCode("");
  }

  const stepNumber = step === "credentials" ? 1 : step === "otp" ? 2 : 3;

  return (
    <div className="grid min-h-[46rem] lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)]">
      <aside
        aria-label="Kestrel security overview"
        className="flex flex-col justify-between gap-6 border-b bg-[radial-gradient(var(--art-line)_1px,transparent_1px)] bg-card bg-size-[18px_18px] p-5 sm:p-8 lg:border-r lg:border-b-0 lg:p-10"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="grid size-8 place-items-center rounded-lg bg-brand font-heading font-semibold text-brand-foreground text-sm"
            >
              K
            </span>
            <div className="leading-tight">
              <p className="font-heading font-semibold text-sm tracking-tight">
                {AUTH_COPY.workspace}
              </p>
              <p className="font-mono text-[11px] text-muted-foreground">Identity Cloud</p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border bg-background px-2.5 py-1 font-mono text-[11px] text-success-foreground">
            <span className="size-1.5 rounded-full bg-success" />
            <span>Operational · 99.99%</span>
          </span>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-brand text-xs uppercase tracking-[0.12em]">
              Zero-trust treasury access
            </p>
            <h2 className="max-w-md font-semibold text-2xl tracking-tight sm:text-3xl">
              Settlement infrastructure built for precision.
            </h2>
            <p className="max-w-md text-muted-foreground text-sm leading-relaxed">
              Hardware-backed passkeys, regional EU & US data residency, and deterministic audit
              logs for every payout and signing key.
            </p>
          </div>

          <div className="flex flex-col gap-3.5 rounded-2xl border bg-card/95 p-4 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-medium text-xs">
                <GlobeIcon aria-hidden="true" className="size-3.5 text-brand" />
                <span>Data residency</span>
              </span>
              <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                p95 {residency.latency}
              </span>
            </div>

            <SegmentedControl
              aria-label="Data residency cluster"
              value={residencyId}
              onValueChange={(next) => {
                if (next === "eu" || next === "us" || next === "ap") setResidencyId(next);
              }}
              className="w-full"
            >
              {RESIDENCY_OPTIONS.map((opt) => (
                <SegmentedControlItem
                  key={opt.id}
                  value={opt.id}
                  className="flex-1 justify-center px-2 text-xs"
                >
                  {opt.shortLabel}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-background px-3 py-2 font-mono text-[11px]">
              <span className="truncate text-foreground">{residency.endpoint}</span>
              <span className="shrink-0 text-success-foreground">TLS 1.3</span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {residency.compliance.map((badge) => (
                <span
                  key={badge}
                  className="rounded-md border bg-background px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="hidden flex-col gap-2.5 rounded-2xl border bg-card/95 p-4 shadow-xs lg:flex">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-foreground">Recent verified sign-ins</span>
              <span className="font-mono text-[11px] text-muted-foreground">Live audit</span>
            </div>
            <div className="flex flex-col divide-y">
              {RECENT_VERIFICATIONS.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 py-2 first:pt-0 last:pb-0 text-xs"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Avatar className="size-7 ring-0">
                      <AvatarFallback className="text-[10px]">{item.initials}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="truncate font-medium text-foreground">{item.actor}</p>
                      <p className="truncate text-muted-foreground text-[11px]">{item.method}</p>
                    </div>
                  </div>
                  <div className="shrink-0 text-right font-mono text-[11px] text-muted-foreground tabular-nums">
                    <p>{item.location}</p>
                    <p className="text-faint">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden flex-col gap-4 border-t pt-5 lg:flex">
          <blockquote className="text-muted-foreground text-xs leading-relaxed">
            “Switching our European treasury ops to Kestrel cut onboarding verification from two
            days to under ninety seconds with full audit trails.”
          </blockquote>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Avatar className="size-7 ring-0">
                <AvatarFallback className="bg-brand-soft text-brand-soft-foreground text-[10px]">
                  CD
                </AvatarFallback>
              </Avatar>
              <div className="text-xs">
                <p className="font-medium text-foreground">Claire Dubois</p>
                <p className="text-muted-foreground">VP Finance, Atelier Nord</p>
              </div>
            </div>
            <div className="flex items-center gap-4 font-mono text-[11px] text-muted-foreground tabular-nums">
              <span>$4.2B / yr</span>
              <span>99.99% SLA</span>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex flex-col bg-background">
        <div className="flex items-center justify-between gap-3 border-b bg-card px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground tabular-nums">
            <LockKeyholeIcon aria-hidden="true" className="size-3.5 text-brand" />
            <span>Step {stepNumber} of 3</span>
            <span className="text-faint">·</span>
            <span className="truncate text-foreground">
              {step === "credentials"
                ? mode === "signin"
                  ? "Credentials"
                  : "Onboarding"
                : step === "otp"
                  ? "Two-factor check"
                  : "Verified"}
            </span>
          </div>

          <Popover>
            <PopoverTrigger
              className={buttonStyles({
                variant: "ghost",
                size: "sm",
                className: "text-muted-foreground hover:text-foreground",
              })}
            >
              <HelpCircleIcon aria-hidden="true" />
              <span>Help</span>
            </PopoverTrigger>
            <PopoverContent align="end">
              <PopoverTitle>Sign-in assistance</PopoverTitle>
              <PopoverDescription>{AUTH_COPY.statusSummary}</PopoverDescription>
              <p className="font-mono text-foreground text-xs">{AUTH_COPY.supportEmail}</p>
            </PopoverContent>
          </Popover>
        </div>

        <div className="flex flex-1 items-center justify-center p-4 py-8 sm:p-8">
          <div className="w-full max-w-md rounded-2xl border bg-card p-5 shadow-xs sm:p-7">
            {step === "credentials" && (
              <div className="flex flex-col gap-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <h2 className="font-semibold text-2xl tracking-tight">
                      {mode === "signin" ? "Sign in to Kestrel" : "Create your workspace"}
                    </h2>
                    <p className="text-muted-foreground text-sm">
                      {mode === "signin"
                        ? `Authenticating against ${residency.label}.`
                        : `Provision your account in ${residency.label}.`}
                    </p>
                  </div>
                </div>

                <Tabs
                  value={mode}
                  onValueChange={(next) => {
                    if (next === "signin" || next === "signup") setMode(next);
                  }}
                >
                  <TabsList aria-label="Authentication mode" className="grid w-full grid-cols-2">
                    <TabsTab value="signin" className="justify-center whitespace-nowrap px-2">
                      Sign in
                    </TabsTab>
                    <TabsTab value="signup" className="justify-center whitespace-nowrap px-2">
                      Create account
                    </TabsTab>
                  </TabsList>

                  <TabsPanel value="signin" className="flex flex-col gap-4 pt-1">
                    <div className="grid grid-cols-3 gap-2">
                      {OAUTH_PROVIDERS.map((provider) => (
                        <Button
                          key={provider.id}
                          variant="outline"
                          size="sm"
                          className="w-full px-2"
                          pendingAnnouncement={`Connecting to ${provider.shortLabel}`}
                          onClick={() => handleOAuthClick(provider)}
                        >
                          <span className="group-data-pending/button:hidden">
                            {provider.id === "github" ? (
                              <GitHubMark />
                            ) : provider.id === "google" ? (
                              <GoogleMark />
                            ) : (
                              <FingerprintIcon aria-hidden="true" className="size-4" />
                            )}
                          </span>
                          <span>{provider.shortLabel}</span>
                        </Button>
                      ))}
                    </div>

                    <div className="flex items-center gap-3">
                      <Separator className="flex-1" />
                      <span className="font-mono text-[11px] text-faint">or work email</span>
                      <Separator className="flex-1" />
                    </div>

                    <form
                      noValidate
                      className="flex flex-col gap-4"
                      onSubmit={(event) => {
                        event.preventDefault();
                        if (!buttonClickHandledRef.current) {
                          signInBtnRef.current?.click();
                        }
                      }}
                    >
                      <Field name="signin-email" invalid={signInErrors.email ? true : undefined}>
                        <div className="flex items-center justify-between gap-2">
                          <FieldLabel>Work email</FieldLabel>
                          <button
                            type="button"
                            onClick={() => {
                              setSignInEmail(AUTH_COPY.emailPlaceholder);
                              setSignInPassword("Kestrel!2026");
                              setSignInErrors({});
                            }}
                            className="inline-flex items-center gap-1 rounded text-brand text-xs transition-colors hover:text-brand/80"
                          >
                            <SparklesIcon aria-hidden="true" className="size-3" />
                            <span>Fill demo</span>
                          </button>
                        </div>
                        <Input
                          type="email"
                          autoComplete="email"
                          placeholder={AUTH_COPY.emailPlaceholder}
                          value={signInEmail}
                          onValueChange={(value) => {
                            setSignInEmail(value);
                            if (signInErrors.email) {
                              setSignInErrors((prev) => ({ ...prev, email: undefined }));
                            }
                          }}
                        />
                        {signInErrors.email && <FieldError match>{signInErrors.email}</FieldError>}
                      </Field>

                      <Field
                        name="signin-password"
                        invalid={signInErrors.password ? true : undefined}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <FieldLabel>Password</FieldLabel>
                          <Dialog open={resetOpen} onOpenChange={setResetOpen}>
                            <DialogTrigger className="rounded text-brand text-xs transition-colors hover:text-brand/80">
                              Forgot password?
                            </DialogTrigger>
                            <DialogContent>
                              <DialogTitle>Reset your password</DialogTitle>
                              <DialogDescription>
                                We will send a single-use recovery link valid for 15 minutes.
                              </DialogDescription>
                              <Field name="reset-email">
                                <FieldLabel>Work email</FieldLabel>
                                <Input
                                  type="email"
                                  placeholder={signInEmail || AUTH_COPY.emailPlaceholder}
                                  value={resetEmail}
                                  onValueChange={setResetEmail}
                                />
                              </Field>
                              <div className="flex justify-end gap-2">
                                <DialogClose className={buttonStyles({ variant: "outline" })}>
                                  Cancel
                                </DialogClose>
                                <Button
                                  className="min-w-36"
                                  pendingAnnouncement="Sending reset link"
                                  onClick={handleResetSubmit}
                                >
                                  Send reset link
                                </Button>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </div>
                        <PasswordInput
                          autoComplete="current-password"
                          value={signInPassword}
                          onValueChange={(value) => {
                            setSignInPassword(value);
                            if (signInErrors.password) {
                              setSignInErrors((prev) => ({ ...prev, password: undefined }));
                            }
                          }}
                        >
                          <PasswordInputControl placeholder="Enter your password" />
                          <PasswordInputToggle />
                        </PasswordInput>
                        {signInErrors.password && (
                          <FieldError match>{signInErrors.password}</FieldError>
                        )}
                      </Field>

                      <label className="flex cursor-pointer items-center gap-2.5 text-sm">
                        <Checkbox
                          checked={rememberDevice}
                          onCheckedChange={(checked) => setRememberDevice(checked === true)}
                        />
                        <span>Trust this browser for 30 days</span>
                      </label>

                      <Button
                        ref={signInBtnRef}
                        type="submit"
                        className="w-full"
                        pendingAnnouncement="Signing in"
                        onClick={handleSignInClick}
                      >
                        Continue
                      </Button>
                    </form>
                  </TabsPanel>

                  <TabsPanel value="signup" className="flex flex-col gap-4 pt-1">
                    <form
                      noValidate
                      className="flex flex-col gap-3.5"
                      onSubmit={(event) => {
                        event.preventDefault();
                        if (!buttonClickHandledRef.current) {
                          signUpBtnRef.current?.click();
                        }
                      }}
                    >
                      <div className="grid gap-3.5 sm:grid-cols-2">
                        <Field name="signup-name" invalid={signUpErrors.name ? true : undefined}>
                          <FieldLabel>Full name</FieldLabel>
                          <Input
                            autoComplete="name"
                            placeholder={AUTH_COPY.namePlaceholder}
                            value={fullName}
                            onValueChange={(value) => {
                              setFullName(value);
                              if (signUpErrors.name) {
                                setSignUpErrors((prev) => ({ ...prev, name: undefined }));
                              }
                            }}
                          />
                          {signUpErrors.name && <FieldError match>{signUpErrors.name}</FieldError>}
                        </Field>

                        <Field name="signup-size">
                          <FieldLabel>Team size</FieldLabel>
                          <Select
                            items={TEAM_SIZE_OPTIONS}
                            value={teamSize}
                            onValueChange={(next) => {
                              if (next) setTeamSize(next);
                            }}
                          >
                            <SelectTrigger />
                            <SelectContent>
                              {TEAM_SIZE_OPTIONS.map((opt) => (
                                <SelectItem key={opt.value} value={opt.value}>
                                  {opt.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </Field>
                      </div>

                      <Field name="signup-workspace">
                        <FieldLabel>Workspace URL</FieldLabel>
                        <div className="flex items-stretch">
                          <span className="inline-flex items-center rounded-l-lg border border-r-0 bg-muted px-2.5 font-mono text-muted-foreground text-xs">
                            kestrel.app/
                          </span>
                          <Input
                            placeholder={AUTH_COPY.workspacePlaceholder}
                            value={workspaceSlug}
                            onValueChange={setWorkspaceSlug}
                            className="rounded-l-none"
                          />
                        </div>
                      </Field>

                      <Field name="signup-email" invalid={signUpErrors.email ? true : undefined}>
                        <FieldLabel>Work email</FieldLabel>
                        <Input
                          type="email"
                          autoComplete="email"
                          placeholder={AUTH_COPY.emailPlaceholder}
                          value={signUpEmail}
                          onValueChange={(value) => {
                            setSignUpEmail(value);
                            if (signUpErrors.email) {
                              setSignUpErrors((prev) => ({ ...prev, email: undefined }));
                            }
                          }}
                        />
                        {signUpErrors.email && <FieldError match>{signUpErrors.email}</FieldError>}
                      </Field>

                      <Field
                        name="signup-password"
                        invalid={signUpErrors.password ? true : undefined}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <FieldLabel>Password</FieldLabel>
                          <span className="font-mono text-[11px] text-muted-foreground">
                            {passwordEval.strengthLabel}
                          </span>
                        </div>
                        <PasswordInput
                          autoComplete="new-password"
                          value={signUpPassword}
                          onValueChange={(value) => {
                            setSignUpPassword(value);
                            if (signUpErrors.password) {
                              setSignUpErrors((prev) => ({ ...prev, password: undefined }));
                            }
                          }}
                        >
                          <PasswordInputControl placeholder="Create a strong password" />
                          <PasswordInputToggle />
                        </PasswordInput>
                        <Meter
                          aria-label="Password strength"
                          value={passwordEval.score}
                          max={100}
                          className="gap-1 pt-0.5 [&_span]:hidden"
                        />
                        <ul className="grid grid-cols-2 gap-1 pt-0.5 text-[11px]">
                          {passwordEval.checks.map((rule) => (
                            <li
                              key={rule.id}
                              className={cn(
                                "flex items-center gap-1.5 transition-colors",
                                rule.ok ? "text-success-foreground" : "text-muted-foreground",
                              )}
                            >
                              <CheckIcon
                                aria-hidden="true"
                                className={cn("size-3 shrink-0", !rule.ok && "opacity-30")}
                              />
                              <span>{rule.label}</span>
                            </li>
                          ))}
                        </ul>
                        {signUpErrors.password && (
                          <FieldError match>{signUpErrors.password}</FieldError>
                        )}
                      </Field>

                      <label className="flex cursor-pointer items-center gap-2.5 text-xs text-muted-foreground">
                        <Checkbox
                          checked={acceptTerms}
                          onCheckedChange={(checked) => setAcceptTerms(checked === true)}
                        />
                        <span>
                          I agree to Kestrel&apos;s security policy and {residency.shortLabel} data
                          terms.
                        </span>
                      </label>

                      <Button
                        ref={signUpBtnRef}
                        type="submit"
                        className="w-full"
                        pendingAnnouncement="Creating workspace"
                        onClick={handleSignUpClick}
                      >
                        Create workspace
                      </Button>
                    </form>
                  </TabsPanel>
                </Tabs>
              </div>
            )}

            {step === "otp" && (
              <div className="flex flex-col gap-5">
                <button
                  type="button"
                  onClick={resetFlow}
                  className="inline-flex w-fit items-center gap-1.5 rounded text-muted-foreground text-xs transition-colors hover:text-foreground"
                >
                  <ArrowLeftIcon aria-hidden="true" className="size-3.5" />
                  <span>Back to credentials</span>
                </button>

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="grid size-9 place-items-center rounded-xl bg-brand-soft text-brand-soft-foreground"
                    >
                      {useRecovery ? (
                        <KeyRoundIcon className="size-4" />
                      ) : (
                        <ShieldCheckIcon className="size-4" />
                      )}
                    </span>
                    <div>
                      <h2 className="font-semibold text-xl tracking-tight">
                        {useRecovery ? "Use a recovery key" : "Check your email"}
                      </h2>
                      <p className="font-mono text-[11px] text-muted-foreground">
                        {residency.endpoint}
                      </p>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    {useRecovery ? (
                      "Enter one of your single-use backup codes saved during setup."
                    ) : (
                      <>
                        Enter the 6-digit code sent to{" "}
                        <span className="font-medium text-foreground">{submittedEmail}</span>.
                      </>
                    )}
                  </p>
                </div>

                <form
                  noValidate
                  className="flex flex-col gap-4"
                  onSubmit={(event) => {
                    event.preventDefault();
                    if (!buttonClickHandledRef.current) {
                      otpBtnRef.current?.click();
                    }
                  }}
                >
                  {useRecovery ? (
                    <Field name="recovery-code" invalid={otpError ? true : undefined}>
                      <FieldLabel>Backup recovery code</FieldLabel>
                      <Input
                        placeholder="KEST-9204-881A"
                        value={recoveryCode}
                        onValueChange={(value) => {
                          setRecoveryCode(value);
                          if (otpError) setOtpError("");
                        }}
                        className="font-mono uppercase"
                      />
                      {otpError && <FieldError match>{otpError}</FieldError>}
                    </Field>
                  ) : (
                    <Field name="otp" invalid={otpError ? true : undefined}>
                      <div className="flex items-center justify-between gap-2">
                        <FieldLabel>Verification code</FieldLabel>
                        <button
                          type="button"
                          onClick={() => {
                            setOtp(AUTH_COPY.demoOtp);
                            setOtpError("");
                          }}
                          className="inline-flex items-center gap-1 rounded text-brand text-xs hover:underline"
                        >
                          <SparklesIcon aria-hidden="true" className="size-3" />
                          <span>Fill {AUTH_COPY.demoOtp}</span>
                        </button>
                      </div>
                      <OTPInput
                        maxLength={6}
                        value={otp}
                        onValueChange={(value) => {
                          setOtp(value);
                          if (otpError) setOtpError("");
                        }}
                        className="gap-1.5 sm:gap-2"
                      >
                        <OTPInputGroup className="gap-1.5 sm:gap-2">
                          <OTPInputSlot
                            index={0}
                            className="w-9 sm:w-[calc(var(--control-h)_+_0.125rem)]"
                          />
                          <OTPInputSlot
                            index={1}
                            className="w-9 sm:w-[calc(var(--control-h)_+_0.125rem)]"
                          />
                          <OTPInputSlot
                            index={2}
                            className="w-9 sm:w-[calc(var(--control-h)_+_0.125rem)]"
                          />
                        </OTPInputGroup>
                        <OTPInputSeparator />
                        <OTPInputGroup className="gap-1.5 sm:gap-2">
                          <OTPInputSlot
                            index={3}
                            className="w-9 sm:w-[calc(var(--control-h)_+_0.125rem)]"
                          />
                          <OTPInputSlot
                            index={4}
                            className="w-9 sm:w-[calc(var(--control-h)_+_0.125rem)]"
                          />
                          <OTPInputSlot
                            index={5}
                            className="w-9 sm:w-[calc(var(--control-h)_+_0.125rem)]"
                          />
                        </OTPInputGroup>
                      </OTPInput>
                      <FieldDescription>
                        Enter any 6 digits to verify, or 000000 to preview an expired-code error.
                      </FieldDescription>
                      {otpError && <FieldError match>{otpError}</FieldError>}
                    </Field>
                  )}

                  <Button
                    ref={otpBtnRef}
                    type="submit"
                    className="w-full"
                    pendingAnnouncement="Verifying code"
                    onClick={handleVerifyClick}
                  >
                    Verify and continue
                  </Button>
                </form>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setUseRecovery((prev) => !prev);
                      setOtpError("");
                    }}
                    className="font-medium text-muted-foreground hover:text-foreground"
                  >
                    {useRecovery ? "Use 6-digit email code" : "Use backup recovery code"}
                  </button>
                  {!useRecovery && (
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={resendCooldown > 0}
                      className="min-w-28 tabular-nums"
                      pendingAnnouncement="Resending code"
                      onClick={handleResendCode}
                    >
                      {resendCooldown > 0 ? `Resend (${resendCooldown}s)` : "Resend code"}
                    </Button>
                  )}
                </div>
              </div>
            )}

            {step === "verified" && (
              <div className="flex flex-col items-start gap-5 py-1">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid size-10 place-items-center rounded-xl bg-success-soft text-success-foreground"
                  >
                    <CheckCircle2Icon className="size-5" />
                  </span>
                  <div>
                    <h2 className="font-semibold text-2xl tracking-tight">Session verified</h2>
                    <p className="text-muted-foreground text-xs">
                      Trusted {rememberDevice ? "for 30 days" : "for this tab only"}
                    </p>
                  </div>
                </div>

                <div className="flex w-full flex-col gap-2.5 rounded-xl border bg-background p-4 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Account</span>
                    <span className="font-medium text-foreground">{submittedEmail}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Workspace</span>
                    <span className="font-mono text-foreground">
                      {workspaceSlug.trim() || "kestrel-eu"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Residency</span>
                    <span className="font-mono text-foreground">{residency.label}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Auth method</span>
                    <span className="font-medium text-foreground">{authMethod}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Two-factor check</span>
                    <span className="rounded bg-success-soft px-1.5 py-0.5 font-medium text-success-foreground">
                      Passed
                    </span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Session ID</span>
                    <button
                      type="button"
                      onClick={() =>
                        toast("Session ID copied", {
                          description: "sess_eu_94f2a81c copied to clipboard.",
                        })
                      }
                      className="inline-flex items-center gap-1 font-mono text-foreground hover:text-brand"
                    >
                      <span>sess_eu_94f2a81c</span>
                      <CopyIcon aria-hidden="true" className="size-3" />
                    </button>
                  </div>
                </div>

                <div className="flex w-full flex-col gap-2">
                  <Link
                    href="/examples/dashboard"
                    className={buttonStyles({ className: "w-full" })}
                  >
                    <span>Open Kestrel dashboard</span>
                    <ArrowRightIcon aria-hidden="true" />
                  </Link>
                  <Button variant="outline" className="w-full" onClick={resetFlow}>
                    Sign out and start over
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
