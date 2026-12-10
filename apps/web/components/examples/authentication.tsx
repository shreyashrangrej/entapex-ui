"use client";

import { ArrowLeftIcon, CircleCheckIcon } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Button, buttonStyles } from "@/components/kit/button";
import { Checkbox } from "@/components/kit/checkbox";
import { Field, FieldDescription, FieldError, FieldLabel, Input } from "@/components/kit/input";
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
import { toast } from "@/components/kit/toast";

type Mode = "sign-in" | "sign-up";
type Step = "credentials" | "code" | "done";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const link = "font-medium text-foreground underline-offset-4 hover:underline";

export function AuthenticationExample() {
  const [mode, setMode] = useState<Mode>("sign-in");
  const [step, setStep] = useState<Step>("credentials");
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [code, setCode] = useState("");

  // The form only submits once every field passes its native constraints.
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setEmail(String(new FormData(event.currentTarget).get("email")));
    setPending(true);
    await wait(1200);
    setPending(false);
    setStep("code");
  }

  async function verify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    await wait(900);
    setPending(false);
    setStep("done");
  }

  function restart() {
    setStep("credentials");
    setCode("");
  }

  return (
    <div className="grid min-h-[44rem] lg:grid-cols-2">
      <div className="flex flex-col gap-10 p-6 sm:p-10">
        <Logo />
        <div className="m-auto flex w-full max-w-sm flex-col gap-6">
          {step === "credentials" && (
            <>
              <div className="flex flex-col gap-1.5">
                <h2 className="font-semibold text-2xl tracking-tight">
                  {mode === "sign-in" ? "Welcome back" : "Create your account"}
                </h2>
                <p className="text-muted-foreground text-sm">
                  {mode === "sign-in"
                    ? "Sign in to pick up where your team left off."
                    : "Free for up to three people. No card needed."}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" onClick={() => wait(800)}>
                  <GitHubMark />
                  GitHub
                </Button>
                <Button variant="outline" onClick={() => wait(800)}>
                  <GoogleMark />
                  Google
                </Button>
              </div>

              <div className="flex items-center gap-3 text-faint text-xs">
                <span className="h-px flex-1 bg-border" />
                or with email
                <span className="h-px flex-1 bg-border" />
              </div>

              <form onSubmit={submit} className="flex flex-col gap-4">
                {mode === "sign-up" && (
                  <Field name="name">
                    <FieldLabel>Full name</FieldLabel>
                    <Input autoComplete="name" placeholder="Ana Ruiz" required />
                    <FieldError match="valueMissing">Tell us what to call you.</FieldError>
                  </Field>
                )}
                <Field name="email">
                  <FieldLabel>Work email</FieldLabel>
                  <Input
                    type="email"
                    autoComplete="email"
                    placeholder="ana@northwind.io"
                    required
                  />
                  <FieldError match="valueMissing">Enter your email address.</FieldError>
                  <FieldError match="typeMismatch">
                    That doesn't look like an email address.
                  </FieldError>
                </Field>
                <Field name="password" className="group">
                  <div className="flex items-center justify-between">
                    <FieldLabel>Password</FieldLabel>
                    {mode === "sign-in" && (
                      <button
                        type="button"
                        className="text-muted-foreground text-xs underline-offset-4 hover:text-foreground hover:underline"
                        onClick={() =>
                          toast("Reset link sent", {
                            description: "If that email has an account, a link is on its way.",
                          })
                        }
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <PasswordInput
                    autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
                    required
                  >
                    <PasswordInputControl
                      minLength={mode === "sign-up" ? 12 : undefined}
                      placeholder={mode === "sign-up" ? "At least 12 characters" : undefined}
                    />
                    <PasswordInputToggle />
                  </PasswordInput>
                  {mode === "sign-up" && (
                    <FieldDescription className="group-data-invalid:hidden">
                      Use 12 or more characters. A short sentence works well.
                    </FieldDescription>
                  )}
                  <FieldError match="valueMissing">Enter your password.</FieldError>
                  <FieldError match="tooShort">Use at least 12 characters.</FieldError>
                </Field>
                {mode === "sign-in" && (
                  <label className="flex items-center gap-2.5 text-sm">
                    <Checkbox name="remember" defaultChecked />
                    Keep me signed in on this device
                  </label>
                )}
                <Button type="submit" className="w-full" disabled={pending} focusableWhenDisabled>
                  {pending ? "Sending code…" : mode === "sign-in" ? "Sign in" : "Create account"}
                </Button>
              </form>

              <p className="text-center text-muted-foreground text-sm">
                {mode === "sign-in" ? "New to Northwind? " : "Already have an account? "}
                <button
                  type="button"
                  className={link}
                  onClick={() => setMode(mode === "sign-in" ? "sign-up" : "sign-in")}
                >
                  {mode === "sign-in" ? "Create an account" : "Sign in"}
                </button>
              </p>
            </>
          )}

          {step === "code" && (
            <form onSubmit={verify} className="flex flex-col gap-6">
              <div className="flex flex-col gap-1.5">
                <h2 className="font-semibold text-2xl tracking-tight">Check your email</h2>
                <p className="text-muted-foreground text-sm">
                  We sent a 6-digit code to{" "}
                  <span className="font-medium text-foreground">{email}</span>. It expires in 10
                  minutes.
                </p>
              </div>
              <Field>
                <FieldLabel>Verification code</FieldLabel>
                <OTPInput maxLength={6} value={code} onValueChange={setCode} autoFocus>
                  <OTPInputGroup>
                    <OTPInputSlot index={0} />
                    <OTPInputSlot index={1} />
                    <OTPInputSlot index={2} />
                  </OTPInputGroup>
                  <OTPInputSeparator />
                  <OTPInputGroup>
                    <OTPInputSlot index={3} />
                    <OTPInputSlot index={4} />
                    <OTPInputSlot index={5} />
                  </OTPInputGroup>
                </OTPInput>
              </Field>
              <Button
                type="submit"
                className="w-full"
                disabled={code.length < 6 || pending}
                focusableWhenDisabled
              >
                {pending ? "Verifying…" : "Verify"}
              </Button>
              <div className="flex items-center justify-between text-sm">
                <button
                  type="button"
                  onClick={restart}
                  className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeftIcon aria-hidden="true" className="size-4" />
                  Use another email
                </button>
                <button
                  type="button"
                  className={link}
                  onClick={() => toast("New code sent", { description: `Check ${email}.` })}
                >
                  Resend code
                </button>
              </div>
            </form>
          )}

          {step === "done" && (
            <div className="flex flex-col items-center gap-4 text-center">
              <span className="grid size-12 place-items-center rounded-full bg-success-soft text-success">
                <CircleCheckIcon aria-hidden="true" className="size-6" />
              </span>
              <div className="flex flex-col gap-1.5">
                <h2 className="font-semibold text-2xl tracking-tight">You're in</h2>
                <p className="text-muted-foreground text-sm">
                  Signed in as {email}. In a real app, this is where your workspace opens.
                </p>
              </div>
              <button
                type="button"
                onClick={restart}
                className={buttonStyles({ variant: "outline" })}
              >
                Start over
              </button>
            </div>
          )}
        </div>
        <p className="text-center text-faint text-xs">
          By continuing you agree to the Terms and the Privacy Policy.
        </p>
      </div>

      <figure className="m-2 flex flex-col justify-end gap-6 rounded-xl bg-[radial-gradient(var(--art-line)_1px,transparent_1px)] bg-muted bg-size-[16px_16px] p-10 max-lg:hidden">
        <blockquote className="max-w-md text-balance font-heading text-2xl leading-snug tracking-tight">
          “We moved forty people over in an afternoon, and nobody asked how to log in.”
        </blockquote>
        <figcaption className="text-muted-foreground text-sm">
          Rui Santos, engineering lead at Tallyfield
        </figcaption>
      </figure>
    </div>
  );
}

function Logo() {
  return (
    <span className="flex items-center gap-2 font-semibold">
      <span className="grid size-7 place-items-center rounded-lg bg-foreground text-background text-xs">
        N
      </span>
      Northwind
    </span>
  );
}

function GitHubMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function GoogleMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M23.5 12.27c0-.82-.07-1.6-.2-2.36H12v4.47h6.46a5.53 5.53 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.56-5.17 3.56-8.73Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.94-2.9l-3.88-3c-1.08.72-2.45 1.15-4.06 1.15-3.13 0-5.78-2.11-6.72-4.95H1.27v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.27a12 12 0 0 0 0 10.8l4.01-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.6 4.59 1.8l3.44-3.44A11.96 11.96 0 0 0 1.27 6.6l4.01 3.1C6.22 6.86 8.87 4.75 12 4.75Z"
      />
    </svg>
  );
}
