import { CopyButton } from "@/components/copy-button";

/** Source with its file name and a copy button. shortcut: no syntax highlighting; add shiki if people ask. */
export function CodeBlock({ fileName, code }: { fileName: string; code: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-card">
      <div className="flex items-center justify-between gap-4 border-b py-1 pr-1 pl-4">
        <span className="truncate font-mono text-muted-foreground text-xs">{fileName}</span>
        <CopyButton text={code} label={`Copy ${fileName}`} />
      </div>
      <pre className="max-h-[32rem] overflow-auto p-4 font-mono text-[13px] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}
