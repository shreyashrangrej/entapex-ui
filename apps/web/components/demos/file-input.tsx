"use client";

import { UploadIcon } from "lucide-react";
import { useState } from "react";
import {
  FileInput,
  FileInputDropzone,
  FileInputItem,
  FileInputList,
  FileInputTrigger,
} from "@/components/kit/file-input";

const accepted = ["application/pdf", "image/png", "image/jpeg"];

const receipt = new File([new Uint8Array(184_320)], "hotel-lisbon-march.pdf", {
  type: "application/pdf",
});

export function FileInputDemo() {
  const [skipped, setSkipped] = useState<string | null>(null);

  return (
    <FileInput
      name="receipts"
      multiple
      maxFiles={5}
      maxSize={10_000_000}
      accept={accepted}
      defaultValue={[receipt]}
      onValueChange={() => setSkipped(null)}
      onReject={(rejected) =>
        setSkipped(
          `Skipped ${rejected.map(({ file }) => file.name).join(", ")}: PDF, PNG or JPG up to 10 MB only.`,
        )
      }
      className="min-h-64 max-w-96"
    >
      <FileInputDropzone>
        <UploadIcon aria-hidden="true" />
        <p className="font-medium">Drop receipts here</p>
        <p className="text-muted-foreground text-xs">PDF, PNG or JPG, up to 10 MB each.</p>
        <FileInputTrigger className="mt-3">Browse files</FileInputTrigger>
      </FileInputDropzone>
      {skipped && (
        <p role="status" className="text-destructive text-xs">
          {skipped}
        </p>
      )}
      <FileInputList aria-label="Receipts">
        <FileInputItem />
      </FileInputList>
    </FileInput>
  );
}
