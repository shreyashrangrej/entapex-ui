import {
  FileInputDropzone as FileInputDropzonePrimitive,
  FileInputItem as FileInputItemPrimitive,
  FileInputItemRemove as FileInputItemRemovePrimitive,
  FileInputList as FileInputListPrimitive,
  FileInput as FileInputPrimitive,
  FileInputTrigger as FileInputTriggerPrimitive,
  formatFileSize,
} from "@ui-sdk/react/file-input";
import type { VariantProps } from "class-variance-authority";
import { FileIcon, FileTextIcon, ImageIcon, XIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { buttonStyles } from "./button";
import type { KitProps } from "./types";

export { formatFileSize } from "@ui-sdk/react/file-input";

export function FileInput({
  className,
  ...props
}: KitProps<ComponentProps<typeof FileInputPrimitive>>) {
  return (
    <FileInputPrimitive
      className={cn("flex w-full flex-col gap-3 data-disabled:opacity-50", className)}
      {...props}
    />
  );
}

/** Opens the system file picker. Styled as a button, outline by default. */
export function FileInputTrigger({
  className,
  variant = "outline",
  size = "sm",
  ...props
}: KitProps<ComponentProps<typeof FileInputTriggerPrimitive>> & VariantProps<typeof buttonStyles>) {
  return (
    <FileInputTriggerPrimitive
      className={cn(buttonStyles({ variant, size }), className)}
      {...props}
    />
  );
}

/** Lights up in the brand colour while files are dragged over it, and red when they'd be refused. */
export function FileInputDropzone({
  className,
  ...props
}: KitProps<ComponentProps<typeof FileInputDropzonePrimitive>>) {
  return (
    <FileInputDropzonePrimitive
      className={cn(
        "flex flex-col items-center justify-center gap-1 rounded-xl border border-faint/40 border-dashed bg-card p-(--surface-p) py-8 text-center text-sm transition-[border-color,background-color,scale] duration-200 ease-snappy data-drag-accept:scale-[1.01] data-dragging:border-brand data-drag-reject:border-destructive data-dragging:bg-brand-soft/50 data-drag-reject:bg-transparent data-disabled:pointer-events-none [&>svg]:mb-2 [&>svg]:size-5 [&>svg]:text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

/** One Tab stop; arrow keys move between files and Delete removes one. */
export function FileInputList({
  className,
  ...props
}: KitProps<ComponentProps<typeof FileInputListPrimitive>>) {
  return (
    <FileInputListPrimitive
      className={cn("flex flex-col gap-2 outline-none empty:hidden", className)}
      {...props}
    />
  );
}

function FileTypeIcon({ type }: { type: string }) {
  const Icon = type.startsWith("image/")
    ? ImageIcon
    : type === "application/pdf" || type.startsWith("text/")
      ? FileTextIcon
      : FileIcon;
  return <Icon aria-hidden="true" className="size-4" />;
}

/** A row for each file: its kind, name, size and a remove button. The list renders it per file. */
export function FileInputItem({
  className,
  ...props
}: Omit<KitProps<ComponentProps<typeof FileInputItemPrimitive>>, "children">) {
  return (
    <FileInputItemPrimitive
      className={cn(
        "fade-in slide-in-from-top-1 flex animate-in items-center gap-3 rounded-lg border bg-card p-2 pe-1 text-sm shadow-xs outline-none duration-200 ease-snappy focus-visible:border-brand focus-visible:ring-4 focus-visible:ring-brand/15",
        className,
      )}
      {...props}
    >
      {({ file }) => (
        <>
          <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
            <FileTypeIcon type={file.type} />
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate font-medium">{file.name}</span>
            <span className="text-muted-foreground text-xs tabular-nums">
              {formatFileSize(file.size)}
            </span>
          </span>
          <FileInputItemRemove />
        </>
      )}
    </FileInputItemPrimitive>
  );
}

/** Named "Remove <file name>" by ui-sdk, and kept out of the Tab order. */
export function FileInputItemRemove({
  className,
  children,
  ...props
}: KitProps<ComponentProps<typeof FileInputItemRemovePrimitive>>) {
  return (
    <FileInputItemRemovePrimitive
      className={cn(
        buttonStyles({ variant: "ghost", size: "icon" }),
        "size-8 rounded-md text-muted-foreground hover:text-foreground",
        className,
      )}
      {...props}
    >
      {children ?? <XIcon aria-hidden="true" />}
    </FileInputItemRemovePrimitive>
  );
}
