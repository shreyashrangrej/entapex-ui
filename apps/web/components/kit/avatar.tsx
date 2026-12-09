import {
  AvatarFallback as AvatarFallbackPrimitive,
  AvatarImage as AvatarImagePrimitive,
  Avatar as AvatarPrimitive,
} from "@ui-sdk/react/avatar";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

export function Avatar({ className, ...props }: KitProps<ComponentProps<typeof AvatarPrimitive>>) {
  return (
    <AvatarPrimitive
      className={cn(
        "relative inline-flex size-10 shrink-0 select-none items-center justify-center overflow-hidden rounded-full bg-muted ring-2 ring-background",
        className,
      )}
      {...props}
    />
  );
}

/** Fades in once loaded, so it never pops over the fallback. */
export function AvatarImage({
  className,
  ...props
}: KitProps<ComponentProps<typeof AvatarImagePrimitive>>) {
  return (
    <AvatarImagePrimitive
      className={cn(
        "absolute inset-0 size-full object-cover transition-opacity duration-300 ease-snappy not-data-[loading-status=loaded]:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

export function AvatarFallback({
  className,
  ...props
}: KitProps<ComponentProps<typeof AvatarFallbackPrimitive>>) {
  return (
    <AvatarFallbackPrimitive
      className={cn("font-medium text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}
