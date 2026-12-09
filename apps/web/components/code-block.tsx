import { FileCodeIcon } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { ScrollArea } from "@/components/kit/scroll-area";
import { highlight } from "@/lib/highlight";

/** Highlighted source with line numbers, its file name and a copy button. */
export async function CodeBlock({
  fileName,
  code,
  lang = "tsx",
}: {
  fileName: string;
  code: string;
  lang?: string;
}) {
  const html = await highlight(code, lang);
  return (
    <figure className="overflow-hidden rounded-xl border bg-card shadow-xs">
      <figcaption className="flex items-center gap-2 border-b bg-muted/40 py-1 pr-1 pl-3">
        <FileCodeIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        <span className="truncate font-mono text-muted-foreground text-xs">{fileName}</span>
        <span className="ml-auto rounded-md border bg-background px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground uppercase">
          {lang}
        </span>
        <CopyButton text={code} label={`Copy ${fileName}`} />
      </figcaption>
      <ScrollArea label={fileName} className="code-block max-h-[32rem]">
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: shiki output of our own source files */}
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </ScrollArea>
    </figure>
  );
}
