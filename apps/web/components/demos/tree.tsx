import { type TreeItemData, treeFromPaths } from "@ui-sdk/core/tree";
import { FileCodeIcon, FileIcon, FolderIcon } from "lucide-react";
import { ScrollArea } from "@/components/kit/scroll-area";
import { Tree, TreeGroup, TreeItem, TreeItemIndicator, TreeItemLabel } from "@/components/kit/tree";

const paths = [
  "app/layout.tsx",
  "app/page.tsx",
  "app/globals.css",
  "app/dashboard/page.tsx",
  "app/dashboard/loading.tsx",
  "app/api/auth/route.ts",
  "components/header.tsx",
  "components/ui/button.tsx",
  "components/ui/dialog.tsx",
  "lib/utils.ts",
  "public/",
  "next.config.ts",
  "package.json",
  "tsconfig.json",
];

function Items({ items }: { items: TreeItemData[] }) {
  return items.map((item) => {
    const Icon = item.children ? FolderIcon : /\.tsx?$/.test(item.label) ? FileCodeIcon : FileIcon;
    return (
      <TreeItem key={item.value} value={item.value}>
        <TreeItemLabel>
          {item.children && <TreeItemIndicator />}
          <Icon aria-hidden="true" />
          <span className="truncate">{item.label}</span>
        </TreeItemLabel>
        {item.children && (
          <TreeGroup>
            <Items items={item.children} />
          </TreeGroup>
        )}
      </TreeItem>
    );
  });
}

export function TreeDemo() {
  return (
    <ScrollArea className="h-80 w-full max-w-64 rounded-xl border bg-card shadow-xs">
      <Tree
        aria-label="Project files"
        paths={paths}
        defaultExpanded={["app", "app/dashboard"]}
        defaultValue="app/dashboard/page.tsx"
        className="w-full p-1"
      >
        <Items items={treeFromPaths(paths)} />
      </Tree>
    </ScrollArea>
  );
}
