import {
  AlertDialogBackdrop,
  AlertDialogContent as AlertDialogContentPrimitive,
  AlertDialogDescription as AlertDialogDescriptionPrimitive,
  AlertDialogTitle as AlertDialogTitlePrimitive,
} from "@ui-sdk/react/alert-dialog";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { backdropStyles, popupStyles } from "./dialog";
import type { KitProps } from "./types";

export { AlertDialog, AlertDialogClose, AlertDialogTrigger } from "@ui-sdk/react/alert-dialog";

/** A dialog that needs an answer: it doesn't close on an outside click. */
export function AlertDialogContent({
  className,
  ...props
}: KitProps<ComponentProps<typeof AlertDialogContentPrimitive>>) {
  return (
    <>
      <AlertDialogBackdrop className={backdropStyles} />
      <AlertDialogContentPrimitive className={cn(popupStyles, "max-w-sm", className)} {...props} />
    </>
  );
}

export function AlertDialogTitle({
  className,
  ...props
}: KitProps<ComponentProps<typeof AlertDialogTitlePrimitive>>) {
  return (
    <AlertDialogTitlePrimitive
      className={cn("font-semibold text-lg tracking-tight", className)}
      {...props}
    />
  );
}

export function AlertDialogDescription({
  className,
  ...props
}: KitProps<ComponentProps<typeof AlertDialogDescriptionPrimitive>>) {
  return (
    <AlertDialogDescriptionPrimitive
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}
