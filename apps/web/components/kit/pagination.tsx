import {
  PaginationEllipsis as PaginationEllipsisPrimitive,
  PaginationLink as PaginationLinkPrimitive,
  PaginationList as PaginationListPrimitive,
  PaginationNext as PaginationNextPrimitive,
  PaginationPrevious as PaginationPreviousPrimitive,
} from "@ui-sdk/react/pagination";
import { ChevronLeftIcon, ChevronRightIcon, EllipsisIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { buttonStyles } from "./button";
import type { KitProps } from "./types";

export { Pagination, PaginationItem } from "@ui-sdk/react/pagination";

/** Keeps the primitive's children, which are usually a function of the page range. */
export function PaginationList({
  className,
  ...props
}: Omit<ComponentProps<typeof PaginationListPrimitive>, "className"> & { className?: string }) {
  return (
    <PaginationListPrimitive className={cn("flex items-center gap-1", className)} {...props} />
  );
}

/** A page; the current one takes the brand tint. */
export function PaginationLink({
  className,
  ...props
}: KitProps<ComponentProps<typeof PaginationLinkPrimitive>>) {
  return (
    <PaginationLinkPrimitive
      className={cn(
        buttonStyles({ variant: "ghost", size: "icon" }),
        "w-auto min-w-(--control-h) px-2 tabular-nums data-current:bg-brand-soft data-current:text-brand-soft-foreground",
        className,
      )}
      {...props}
    />
  );
}

const step = cn(buttonStyles({ variant: "ghost" }), "gap-1 px-[calc(var(--control-px)_*_0.625)]");

/** "Previous" by default; the label hides on phones and stays for screen readers. */
export function PaginationPrevious({
  className,
  children = "Previous",
  ...props
}: KitProps<ComponentProps<typeof PaginationPreviousPrimitive>>) {
  return (
    <PaginationPreviousPrimitive className={cn(step, className)} {...props}>
      <ChevronLeftIcon aria-hidden="true" />
      <span className="max-sm:sr-only">{children}</span>
    </PaginationPreviousPrimitive>
  );
}

export function PaginationNext({
  className,
  children = "Next",
  ...props
}: KitProps<ComponentProps<typeof PaginationNextPrimitive>>) {
  return (
    <PaginationNextPrimitive className={cn(step, className)} {...props}>
      <span className="max-sm:sr-only">{children}</span>
      <ChevronRightIcon aria-hidden="true" />
    </PaginationNextPrimitive>
  );
}

export function PaginationEllipsis({
  className,
  ...props
}: KitProps<ComponentProps<typeof PaginationEllipsisPrimitive>>) {
  return (
    <PaginationEllipsisPrimitive
      className={cn("flex size-(--control-h) items-center justify-center text-faint", className)}
      {...props}
    >
      <EllipsisIcon className="size-4" />
    </PaginationEllipsisPrimitive>
  );
}
