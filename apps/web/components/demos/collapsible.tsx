import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@/components/kit/collapsible";

const files = [
  { path: "app/checkout/page.tsx", added: 48, removed: 12 },
  { path: "components/cart-summary.tsx", added: 21, removed: 3 },
  { path: "lib/pricing.ts", added: 9, removed: 27 },
  { path: "e2e/checkout.spec.ts", added: 64, removed: 0 },
];

export function CollapsibleDemo() {
  return (
    <Collapsible defaultOpen className="max-w-sm">
      <CollapsibleTrigger>
        <span className="flex min-w-0 flex-col gap-0.5">
          <span>Pull request #482</span>
          <span className="font-normal text-muted-foreground text-xs tabular-nums">
            4 files changed, +142 −42
          </span>
        </span>
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <ul className="flex flex-col divide-y border-t">
          {files.map((file) => (
            <li key={file.path} className="flex items-center justify-between gap-3 py-2">
              <span className="truncate font-mono text-xs">{file.path}</span>
              <span className="shrink-0 text-muted-foreground text-xs tabular-nums">
                +{file.added} −{file.removed}
              </span>
            </li>
          ))}
        </ul>
      </CollapsiblePanel>
    </Collapsible>
  );
}
