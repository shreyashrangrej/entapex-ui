import {
  TokenInputEditor as TokenInputEditorPrimitive,
  TokenInputToken as TokenInputTokenPrimitive,
  TokenInputTokenRemove as TokenInputTokenRemovePrimitive,
} from "@ui-sdk/react/token-input";
import { XIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { fieldControl } from "./input";
import type { KitProps } from "./types";

export {
  createTokenInputController,
  TokenInput,
  type TokenInputValue,
} from "@ui-sdk/react/token-input";

/** A multiline field like Textarea. The placeholder is drawn from aria-placeholder while it's empty. */
export function TokenInputEditor({
  className,
  ...props
}: KitProps<ComponentProps<typeof TokenInputEditorPrimitive>>) {
  return (
    <TokenInputEditorPrimitive
      className={cn(
        fieldControl,
        "relative h-auto min-h-20 whitespace-pre-wrap break-words py-2 leading-relaxed data-empty:before:pointer-events-none data-empty:before:absolute data-empty:before:text-faint data-empty:before:content-[attr(aria-placeholder)] data-readonly:cursor-default",
        className,
      )}
      {...props}
    />
  );
}

/** A chip that moves, copies and deletes as one piece. Pops in when inserted. */
export function TokenInputToken({
  className,
  ...props
}: KitProps<ComponentProps<typeof TokenInputTokenPrimitive>>) {
  return (
    <TokenInputTokenPrimitive
      className={cn(
        "fade-in zoom-in-90 inline-flex animate-in items-center gap-1 rounded-md bg-brand-soft px-1.5 align-baseline font-medium text-[0.92em] text-brand-soft-foreground leading-normal transition-[box-shadow,opacity] duration-200 ease-spring data-pending:animate-pulse data-unresolved:bg-muted data-unresolved:text-muted-foreground data-selected:ring-2 data-selected:ring-brand/50 [&_svg]:size-3.5",
        className,
      )}
      {...props}
    />
  );
}

/** Hidden from screen readers: Backspace removes a token from the keyboard. */
export function TokenInputTokenRemove({
  className,
  children,
  ...props
}: KitProps<ComponentProps<typeof TokenInputTokenRemovePrimitive>>) {
  return (
    <TokenInputTokenRemovePrimitive
      className={cn(
        "-me-0.5 inline-flex cursor-pointer rounded-sm p-px opacity-60 transition-[opacity,background-color] duration-150 hover:bg-brand/15 hover:opacity-100 data-disabled:hidden data-readonly:hidden",
        className,
      )}
      {...props}
    >
      {children ?? <XIcon aria-hidden="true" />}
    </TokenInputTokenRemovePrimitive>
  );
}
