import {
  ToolbarButton as ToolbarButtonPrimitive,
  ToolbarGroup as ToolbarGroupPrimitive,
  ToolbarInput as ToolbarInputPrimitive,
  ToolbarLink as ToolbarLinkPrimitive,
  Toolbar as ToolbarPrimitive,
  ToolbarSeparator as ToolbarSeparatorPrimitive,
} from "@ui-sdk/react/toolbar";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { fieldControl } from "./input";
import type { KitProps } from "./types";

/** Same as a Toggle from ./toggle-group, so buttons and toggles line up in one bar. */
const itemStyles =
  "inline-flex h-[calc(var(--control-h)_-_0.25rem)] min-w-[calc(var(--control-h)_-_0.25rem)] items-center justify-center gap-2 rounded-lg px-2 font-(family-name:--control-font) font-medium text-(length:--control-text) text-muted-foreground transition-[background-color,color,scale] duration-150 ease-snappy hover:bg-accent hover:text-foreground active:scale-95 data-disabled:opacity-50 data-open:bg-accent data-open:text-foreground [&_svg]:size-4";

/** Wraps on narrow screens rather than overflowing. */
export function Toolbar({
  className,
  ...props
}: KitProps<ComponentProps<typeof ToolbarPrimitive>>) {
  return (
    <ToolbarPrimitive
      className={cn(
        "flex w-fit max-w-full flex-wrap items-center gap-1 rounded-xl border bg-card p-1 shadow-xs data-[orientation=vertical]:flex-col",
        className,
      )}
      {...props}
    />
  );
}

export function ToolbarButton({
  className,
  ...props
}: KitProps<ComponentProps<typeof ToolbarButtonPrimitive>>) {
  return <ToolbarButtonPrimitive className={cn(itemStyles, className)} {...props} />;
}

export function ToolbarLink({
  className,
  ...props
}: KitProps<ComponentProps<typeof ToolbarLinkPrimitive>>) {
  return <ToolbarLinkPrimitive className={cn(itemStyles, className)} {...props} />;
}

export function ToolbarInput({
  className,
  ...props
}: KitProps<ComponentProps<typeof ToolbarInputPrimitive>>) {
  return (
    <ToolbarInputPrimitive
      className={cn(fieldControl, "h-[calc(var(--control-h)_-_0.25rem)] w-32", className)}
      {...props}
    />
  );
}

export function ToolbarGroup({
  className,
  ...props
}: KitProps<ComponentProps<typeof ToolbarGroupPrimitive>>) {
  return (
    <ToolbarGroupPrimitive
      className={cn("flex items-center gap-1 data-[orientation=vertical]:flex-col", className)}
      {...props}
    />
  );
}

/** Runs across the toolbar: upright in a row, flat in a column. */
export function ToolbarSeparator({
  className,
  ...props
}: KitProps<ComponentProps<typeof ToolbarSeparatorPrimitive>>) {
  return (
    <ToolbarSeparatorPrimitive
      className={cn(
        "shrink-0 bg-border data-[orientation=horizontal]:my-1 data-[orientation=vertical]:mx-1 data-[orientation=horizontal]:h-px data-[orientation=vertical]:h-5 data-[orientation=horizontal]:w-5 data-[orientation=vertical]:w-px",
        className,
      )}
      {...props}
    />
  );
}
