import {
  AccordionHeader,
  AccordionItem as AccordionItemPrimitive,
  AccordionPanel as AccordionPanelPrimitive,
  Accordion as AccordionPrimitive,
  AccordionTrigger as AccordionTriggerPrimitive,
} from "@ui-sdk/react/accordion";
import { ChevronDownIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

export function Accordion({
  className,
  ...props
}: KitProps<ComponentProps<typeof AccordionPrimitive>>) {
  return (
    <AccordionPrimitive
      className={cn("w-full rounded-xl border bg-card px-(--surface-p) shadow-xs", className)}
      {...props}
    />
  );
}

export function AccordionItem({
  className,
  ...props
}: KitProps<ComponentProps<typeof AccordionItemPrimitive>>) {
  return (
    <AccordionItemPrimitive className={cn("border-b last:border-b-0", className)} {...props} />
  );
}

/** The trigger inside its heading, with a chevron that turns as the panel opens. */
export function AccordionTrigger({
  className,
  children,
  ...props
}: KitProps<ComponentProps<typeof AccordionTriggerPrimitive>>) {
  return (
    <AccordionHeader className="flex">
      <AccordionTriggerPrimitive
        className={cn(
          "group flex flex-1 items-center justify-between gap-4 py-(--surface-p) text-left font-medium text-(length:--control-text) transition-colors hover:text-brand data-disabled:opacity-50",
          className,
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon
          aria-hidden="true"
          className="size-4 shrink-0 text-muted-foreground transition-transform duration-250 ease-snappy group-data-open:rotate-180"
        />
      </AccordionTriggerPrimitive>
    </AccordionHeader>
  );
}

export function AccordionPanel({
  className,
  children,
  ...props
}: KitProps<ComponentProps<typeof AccordionPanelPrimitive>>) {
  return (
    <AccordionPanelPrimitive
      className="h-(--accordion-panel-height) overflow-hidden transition-[height,opacity] duration-250 ease-snappy data-ending-style:h-0 data-starting-style:h-0 data-ending-style:opacity-0 data-starting-style:opacity-0"
      {...props}
    >
      <div className={cn("pb-4 text-muted-foreground text-sm", className)}>{children}</div>
    </AccordionPanelPrimitive>
  );
}
