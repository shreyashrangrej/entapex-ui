import { LayoutGridIcon, ListIcon, TableIcon } from "lucide-react";
import { SegmentedControl, SegmentedControlItem } from "@/components/kit/segmented-control";

export function SegmentedControlDemo() {
  return (
    <SegmentedControl aria-label="View" defaultValue="grid">
      <SegmentedControlItem value="list">
        <ListIcon aria-hidden="true" />
        List
      </SegmentedControlItem>
      <SegmentedControlItem value="grid">
        <LayoutGridIcon aria-hidden="true" />
        Grid
      </SegmentedControlItem>
      <SegmentedControlItem value="table">
        <TableIcon aria-hidden="true" />
        Table
      </SegmentedControlItem>
    </SegmentedControl>
  );
}
