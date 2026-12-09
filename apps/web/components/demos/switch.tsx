import { Switch } from "@/components/kit/switch";

export function SwitchDemo() {
  return (
    <div className="flex w-full max-w-64 flex-col gap-4">
      <label className="flex items-center justify-between gap-6 font-medium text-sm">
        Airplane mode
        <Switch />
      </label>
      <label className="flex items-center justify-between gap-6 font-medium text-sm">
        Wi-Fi
        <Switch defaultChecked />
      </label>
      <label className="flex items-center justify-between gap-6 font-medium text-muted-foreground text-sm">
        Bluetooth (managed)
        <Switch defaultChecked disabled />
      </label>
    </div>
  );
}
