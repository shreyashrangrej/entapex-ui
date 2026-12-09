import type { ReactNode } from "react";

/** ui-sdk part props with `className` and `children` narrowed to plain values, so wrappers can merge and place them. */
export type KitProps<P> = Omit<P, "className" | "children"> & {
  className?: string;
  children?: ReactNode;
};
