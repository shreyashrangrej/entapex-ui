import {
  DialogBackdrop,
  DialogContent as DialogContentPrimitive,
  DialogDescription as DialogDescriptionPrimitive,
  DialogTitle as DialogTitlePrimitive,
} from "@ui-sdk/react/dialog";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

export { Dialog, DialogClose, DialogTrigger } from "@ui-sdk/react/dialog";

/** The content with its backdrop: both fade, the panel rises and settles. */
export function DialogContent({
  className,
  ...props
}: KitProps<ComponentProps<typeof DialogContentPrimitive>>) {
  return (
    <>
      <DialogBackdrop className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] transition-opacity duration-200 ease-snappy data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <DialogContentPrimitive
        className={cn(
          "fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-2rem)] w-[min(28rem,calc(100%-2rem))] flex-col gap-4 overflow-y-auto rounded-2xl border bg-popover p-6 text-popover-foreground shadow-2xl outline-none transition-[opacity,translate,scale] duration-250 ease-snappy data-ending-style:translate-y-2 data-starting-style:translate-y-4 data-ending-style:scale-98 data-starting-style:scale-96 data-ending-style:opacity-0 data-starting-style:opacity-0 data-ending-style:duration-150",
          className,
        )}
        {...props}
      />
    </>
  );
}

export function DialogTitle({
  className,
  ...props
}: KitProps<ComponentProps<typeof DialogTitlePrimitive>>) {
  return (
    <DialogTitlePrimitive
      className={cn("font-semibold text-lg tracking-tight", className)}
      {...props}
    />
  );
}

export function DialogDescription({
  className,
  ...props
}: KitProps<ComponentProps<typeof DialogDescriptionPrimitive>>) {
  return (
    <DialogDescriptionPrimitive
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}
