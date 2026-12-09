import {
  CommandEmpty as CommandEmptyPrimitive,
  CommandGroupLabel as CommandGroupLabelPrimitive,
  CommandInput as CommandInputPrimitive,
  CommandItem as CommandItemPrimitive,
  CommandItemText as CommandItemTextPrimitive,
  CommandList as CommandListPrimitive,
  Command as CommandPrimitive,
  CommandSeparator as CommandSeparatorPrimitive,
  CommandShortcut as CommandShortcutPrimitive,
} from "@ui-sdk/react/command";
import { SearchIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

export { CommandGroup, CommandItemIcon } from "@ui-sdk/react/command";

export function Command({
  className,
  ...props
}: KitProps<ComponentProps<typeof CommandPrimitive>>) {
  return (
    <CommandPrimitive
      className={cn(
        "flex w-full flex-col overflow-hidden rounded-xl border bg-popover text-popover-foreground shadow-lg",
        className,
      )}
      {...props}
    />
  );
}

/** The search field on a row with its icon, ruled off from the list. */
export function CommandInput({
  className,
  ...props
}: KitProps<ComponentProps<typeof CommandInputPrimitive>>) {
  return (
    <div className="flex items-center gap-2 border-b px-3">
      <SearchIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
      <CommandInputPrimitive
        className={cn(
          "h-(--control-h) min-w-0 flex-1 bg-transparent text-(length:--control-text) outline-none placeholder:text-faint",
          className,
        )}
        {...props}
      />
    </div>
  );
}

export function CommandList({
  className,
  ...props
}: KitProps<ComponentProps<typeof CommandListPrimitive>>) {
  return (
    <CommandListPrimitive
      className={cn("max-h-72 scroll-py-1 overflow-y-auto p-1", className)}
      {...props}
    />
  );
}

export function CommandEmpty({
  className,
  ...props
}: KitProps<ComponentProps<typeof CommandEmptyPrimitive>>) {
  return (
    <CommandEmptyPrimitive
      className={cn("py-6 text-center text-muted-foreground text-sm empty:p-0", className)}
      {...props}
    />
  );
}

export function CommandGroupLabel({
  className,
  ...props
}: KitProps<ComponentProps<typeof CommandGroupLabelPrimitive>>) {
  return (
    <CommandGroupLabelPrimitive
      className={cn("px-2 pt-2 pb-1 font-medium text-muted-foreground text-xs", className)}
      {...props}
    />
  );
}

/** Looks like a MenuItem; dims while the action's promise runs. */
export function CommandItem({
  className,
  ...props
}: KitProps<ComponentProps<typeof CommandItemPrimitive>>) {
  return (
    <CommandItemPrimitive
      className={cn(
        "flex min-h-(--item-h) cursor-default select-none items-center gap-2 rounded-md px-2 text-(length:--control-text) outline-none transition-colors duration-100 data-disabled:opacity-50 data-highlighted:bg-accent data-pending:opacity-70 [&_svg]:size-4 [&_svg]:text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

/** The label, with the letters that matched the search in the brand colour. */
export function CommandItemText({
  className,
  ...props
}: KitProps<ComponentProps<typeof CommandItemTextPrimitive>>) {
  return (
    <CommandItemTextPrimitive
      className={cn(
        "[&_mark]:bg-transparent [&_mark]:font-semibold [&_mark]:text-brand",
        className,
      )}
      {...props}
    />
  );
}

export function CommandShortcut({
  className,
  ...props
}: KitProps<ComponentProps<typeof CommandShortcutPrimitive>>) {
  return (
    <CommandShortcutPrimitive
      className={cn("ml-auto text-muted-foreground text-xs tracking-widest", className)}
      {...props}
    />
  );
}

export function CommandSeparator({
  className,
  ...props
}: KitProps<ComponentProps<typeof CommandSeparatorPrimitive>>) {
  return (
    <CommandSeparatorPrimitive className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />
  );
}
