import { ScrollArea } from "@/components/kit/scroll-area";

const releases = Array.from({ length: 24 }, (_, index) => {
  const minor = 24 - index;
  return {
    version: `v2.${minor}.0`,
    note: ["Faster cold starts", "New regions", "Audit log export", "Smaller bundles"][index % 4],
  };
});

export function ScrollAreaDemo() {
  return (
    <ScrollArea label="Release history" className="h-64 w-full max-w-72 rounded-xl border bg-card">
      <ul className="flex flex-col p-2">
        {releases.map((release) => (
          <li
            key={release.version}
            className="flex items-baseline justify-between gap-4 rounded-md px-2 py-1.5 text-sm"
          >
            <span className="font-mono text-xs">{release.version}</span>
            <span className="text-muted-foreground">{release.note}</span>
          </li>
        ))}
      </ul>
    </ScrollArea>
  );
}
