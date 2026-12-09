import { RatingItem as RatingItemPrimitive, Rating as RatingPrimitive } from "@ui-sdk/react/rating";
import { StarIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

/** Renders a star per point; pass a RatingItem as children to use another icon. */
export function Rating({
  className,
  children = <RatingItem />,
  ...props
}: KitProps<ComponentProps<typeof RatingPrimitive>>) {
  return (
    <RatingPrimitive
      className={cn("inline-flex w-fit items-center gap-0.5 data-disabled:opacity-50", className)}
      {...props}
    >
      {children}
    </RatingPrimitive>
  );
}

/**
 * A faint icon with a brand copy over it, clipped to --rating-fill, so half stars and averages
 * like 4.6 fill part of a star. The clip glides as the pointer previews a score.
 */
export function RatingItem({
  className,
  children = <StarIcon aria-hidden="true" />,
  ...props
}: KitProps<ComponentProps<typeof RatingItemPrimitive>>) {
  return (
    <RatingItemPrimitive
      className={cn(
        "relative inline-grid size-[calc(var(--check-size)_*_1.4)] place-items-center transition-[scale] duration-200 ease-spring not-data-readonly:active:scale-90 data-highlighted:scale-110 data-readonly:size-(--check-size) [&_svg]:size-full [&_svg]:fill-current",
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="col-start-1 row-start-1 size-full text-faint/35">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="col-start-1 row-start-1 size-full text-brand transition-[clip-path] duration-150 ease-snappy [clip-path:inset(0_calc(100%_-_var(--rating-fill)_*_100%)_0_0)] rtl:[clip-path:inset(0_0_0_calc(100%_-_var(--rating-fill)_*_100%))]"
      >
        {children}
      </span>
    </RatingItemPrimitive>
  );
}
