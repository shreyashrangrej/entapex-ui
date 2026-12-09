import { buttonStyles } from "@/components/kit/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/kit/drawer";
import { Switch } from "@/components/kit/switch";

const filters = ["Only open issues", "Assigned to me", "Has a pull request"];

export function DrawerDemo() {
  return (
    <Drawer>
      <DrawerTrigger className={buttonStyles({ variant: "outline" })}>Filters</DrawerTrigger>
      <DrawerContent>
        <div className="flex flex-col gap-1">
          <DrawerTitle>Filters</DrawerTitle>
          <DrawerDescription>Drag the handle down, or press Escape, to close.</DrawerDescription>
        </div>
        {filters.map((filter) => (
          <label key={filter} className="flex items-center justify-between gap-4 text-sm">
            {filter}
            <Switch />
          </label>
        ))}
        <DrawerClose className={buttonStyles({ className: "mt-2" })}>Show 24 results</DrawerClose>
      </DrawerContent>
    </Drawer>
  );
}
