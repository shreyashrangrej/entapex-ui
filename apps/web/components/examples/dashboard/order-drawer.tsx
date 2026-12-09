"use client";

import {
  CheckIcon,
  CopyIcon,
  CreditCardIcon,
  FileTextIcon,
  GlobeIcon,
  RotateCcwIcon,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/kit/avatar";
import { Button, buttonStyles } from "@/components/kit/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
} from "@/components/kit/drawer";
import { Separator } from "@/components/kit/separator";
import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@/components/kit/timeline";
import { cn } from "@/lib/utils";
import type { OrderRow, OrderStatus } from "./data";

const STATUS_BADGE: Record<OrderStatus, string> = {
  Paid: "bg-success-soft text-success-foreground",
  Processing: "bg-brand-soft text-brand-soft-foreground",
  Pending: "bg-muted text-muted-foreground",
  Refunded: "bg-destructive/10 text-destructive",
};

type OrderDrawerProps = {
  order: OrderRow | null;
  onOpenChange: (open: boolean) => void;
  onAction: (order: OrderRow, action: "copy" | "receipt" | "mark-paid" | "refund") => void;
};

export function OrderInspectorDrawer({ order, onOpenChange, onAction }: OrderDrawerProps) {
  return (
    <Drawer open={order !== null} onOpenChange={onOpenChange}>
      <DrawerContent>
        {order && (
          <>
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <DrawerTitle className="font-mono text-base tabular-nums">{order.id}</DrawerTitle>
                  <span
                    className={cn(
                      "inline-flex items-center rounded-md px-2 py-0.5 font-medium text-xs",
                      STATUS_BADGE[order.status],
                    )}
                  >
                    {order.status}
                  </span>
                </div>
                <DrawerDescription>
                  {order.plan} · Settled in {order.country} on {order.date}
                </DrawerDescription>
              </div>
              <p className="font-heading font-semibold text-2xl tracking-tight tabular-nums">
                {order.amount}
              </p>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl border bg-background p-3.5">
              <div className="flex min-w-0 items-center gap-3">
                <Avatar className="size-10 ring-0">
                  <AvatarFallback className="bg-brand-soft font-semibold text-brand-soft-foreground text-xs">
                    {order.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="truncate font-medium text-sm">{order.customer}</p>
                  <p className="truncate text-muted-foreground text-xs">
                    {order.company} · {order.email}
                  </p>
                </div>
              </div>
              <span className="hidden items-center gap-1 rounded-md border bg-card px-2 py-1 font-mono text-muted-foreground text-xs sm:inline-flex">
                <GlobeIcon aria-hidden="true" className="size-3" />
                {order.country}
              </span>
            </div>

            <div className="flex flex-col gap-2 rounded-xl border bg-background p-3.5 text-xs">
              <div className="flex items-center justify-between gap-2 pb-1">
                <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                  <CreditCardIcon aria-hidden="true" className="size-3.5 text-muted-foreground" />
                  Payment breakdown
                </span>
                <span className="font-mono text-muted-foreground">{order.paymentMethod}</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between pt-1">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-mono tabular-nums">{order.subtotal}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">EU VAT / tax</span>
                <span className="font-mono tabular-nums">{order.tax}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Processing fee</span>
                <span className="font-mono text-muted-foreground tabular-nums">-{order.fee}</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between font-medium text-sm">
                <span>Net settlement</span>
                <span className="font-mono tabular-nums">{order.net}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <h4 className="font-medium text-muted-foreground text-xs">Settlement timeline</h4>
              <Timeline aria-label={`Timeline for ${order.id}`}>
                {order.timeline.map((step) => (
                  <TimelineItem key={step.title} status={step.status} className="pb-4 last:pb-0">
                    <TimelineMarker>
                      {step.status === "complete" && <CheckIcon aria-hidden="true" />}
                    </TimelineMarker>
                    <TimelineConnector />
                    <TimelineTitle>{step.title}</TimelineTitle>
                    <TimelineTime>{step.time}</TimelineTime>
                    <TimelineDescription className="text-xs">{step.detail}</TimelineDescription>
                  </TimelineItem>
                ))}
              </Timeline>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3">
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => onAction(order, "copy")}>
                  <CopyIcon aria-hidden="true" />
                  Copy ID
                </Button>
                <Button variant="outline" size="sm" onClick={() => onAction(order, "receipt")}>
                  <FileTextIcon aria-hidden="true" />
                  Receipt
                </Button>
                {order.status !== "Paid" && (
                  <Button size="sm" onClick={() => onAction(order, "mark-paid")}>
                    <CheckIcon aria-hidden="true" />
                    Mark paid
                  </Button>
                )}
                {order.status !== "Refunded" && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-destructive/40 text-destructive hover:bg-destructive/10"
                    onClick={() => onAction(order, "refund")}
                  >
                    <RotateCcwIcon aria-hidden="true" />
                    Refund
                  </Button>
                )}
              </div>
              <DrawerClose className={buttonStyles({ variant: "ghost", size: "sm" })}>
                Close
              </DrawerClose>
            </div>
          </>
        )}
      </DrawerContent>
    </Drawer>
  );
}
