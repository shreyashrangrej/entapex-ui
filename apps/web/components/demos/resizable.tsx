import { Resizable, ResizableHandle, ResizablePanel } from "@/components/kit/resizable";

const source = ["# Release 2.4", "", "- Faster search", "- Resumable uploads", "- Shared folders"];

export function ResizableDemo() {
  return (
    <div className="h-56 w-full max-w-md overflow-hidden rounded-xl border bg-card text-sm shadow-xs">
      <Resizable>
        <ResizablePanel defaultSize={50} minSize={30} className="flex flex-col overflow-hidden">
          <div className="border-b px-3 py-2 font-mono text-muted-foreground text-xs">
            RELEASE.md
          </div>
          <pre className="flex-1 overflow-hidden whitespace-pre-wrap break-words p-3 font-mono text-xs leading-5">
            {source.join("\n")}
          </pre>
        </ResizablePanel>
        <ResizableHandle aria-label="Resize editor" />
        <ResizablePanel minSize={30} className="flex flex-col overflow-hidden">
          <div className="border-b px-3 py-2 text-muted-foreground text-xs">Preview</div>
          <div className="flex flex-1 flex-col gap-2 overflow-hidden p-3">
            <h3 className="font-semibold text-base">Release 2.4</h3>
            <ul className="list-disc ps-4 text-muted-foreground">
              <li>Faster search</li>
              <li>Resumable uploads</li>
              <li>Shared folders</li>
            </ul>
          </div>
        </ResizablePanel>
      </Resizable>
    </div>
  );
}
