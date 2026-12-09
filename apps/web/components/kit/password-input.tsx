import {
  PasswordInputControl as PasswordInputControlPrimitive,
  PasswordInput as PasswordInputPrimitive,
  PasswordInputToggle as PasswordInputTogglePrimitive,
} from "@ui-sdk/react/password-input";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { buttonStyles } from "./button";
import { fieldControl } from "./input";
import type { KitProps } from "./types";

/** The field's box. The native input and the toggle sit inside it, so it takes the focus ring. */
export function PasswordInput({
  className,
  ...props
}: KitProps<ComponentProps<typeof PasswordInputPrimitive>>) {
  return (
    <PasswordInputPrimitive
      className={cn(
        fieldControl,
        "flex items-center gap-1 pe-1 focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/15 in-data-invalid:border-destructive",
        className,
      )}
      {...props}
    />
  );
}

export function PasswordInputControl({
  className,
  ...props
}: KitProps<ComponentProps<typeof PasswordInputControlPrimitive>>) {
  return (
    <PasswordInputControlPrimitive
      className={cn(
        "h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-faint disabled:cursor-not-allowed",
        className,
      )}
      {...props}
    />
  );
}

/** Shows an eye, or a struck-out eye while the password is visible. Named by what it does. */
export function PasswordInputToggle({
  className,
  children,
  "aria-label": label = "Show password",
  ...props
}: KitProps<ComponentProps<typeof PasswordInputTogglePrimitive>>) {
  return (
    <PasswordInputTogglePrimitive
      aria-label={label}
      className={cn(
        buttonStyles({ variant: "ghost", size: "icon" }),
        "group/toggle size-[calc(var(--control-h)_-_0.5rem)] rounded-md text-muted-foreground hover:text-foreground",
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <EyeIcon
            aria-hidden="true"
            className="fade-in zoom-in-75 animate-in duration-200 ease-spring group-data-visible/toggle:hidden"
          />
          <EyeOffIcon
            aria-hidden="true"
            className="fade-in zoom-in-75 not-group-data-visible/toggle:hidden animate-in duration-200 ease-spring"
          />
        </>
      )}
    </PasswordInputTogglePrimitive>
  );
}
