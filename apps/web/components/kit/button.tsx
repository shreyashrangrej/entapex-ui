import { Button as ButtonPrimitive } from "@ui-sdk/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

/** Also used to style other parts as buttons, like a dialog or menu trigger. */
export const buttonStyles = cva(
  "group/button relative inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap font-medium transition-[background-color,color,box-shadow,scale] duration-150 ease-snappy active:scale-97 data-disabled:pointer-events-none data-disabled:opacity-50 data-pending:cursor-wait [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        solid:
          "bg-brand text-brand-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_1px_2px_rgb(0_0_0/0.12)] hover:bg-brand/90",
        secondary: "bg-secondary text-secondary-foreground hover:bg-accent",
        outline: "border bg-background shadow-xs hover:bg-accent",
        ghost: "hover:bg-accent",
      },
      size: {
        sm: "h-8 rounded-md px-3 text-xs",
        md: "h-9 rounded-lg px-4 text-sm",
        lg: "h-11 rounded-xl px-6 text-base",
        icon: "size-9 rounded-lg",
      },
    },
    defaultVariants: { variant: "solid", size: "md" },
  },
);

type ButtonProps = KitProps<ComponentProps<typeof ButtonPrimitive>> &
  VariantProps<typeof buttonStyles>;

export function Button({ className, variant, size, children, ...props }: ButtonProps) {
  return (
    <ButtonPrimitive className={cn(buttonStyles({ variant, size }), className)} {...props}>
      <span
        aria-hidden="true"
        className="hidden size-4 animate-spin rounded-full border-2 border-current border-r-transparent group-data-pending/button:block"
      />
      {children}
    </ButtonPrimitive>
  );
}
