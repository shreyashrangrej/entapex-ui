import { CopyIcon, EllipsisIcon, PencilIcon, SendIcon, Trash2Icon } from "lucide-react";
import { buttonStyles } from "@/components/kit/button";
import { Checkbox } from "@/components/kit/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/kit/dialog";
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@/components/kit/menu";
import { Slider, SliderValue } from "@/components/kit/slider";
import { Switch } from "@/components/kit/switch";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/kit/tabs";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/kit/tooltip";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const TOGGLES = [
  { label: "Public project", hint: "Anyone with the link can see deployments.", on: true },
  { label: "Require review", hint: "Merges wait for one approval.", on: false },
];

const ALERTS = [
  { label: "Deploy succeeded", on: true },
  { label: "Deploy failed", on: true },
  { label: "New comment", on: false },
  { label: "Weekly summary", on: false },
];

const MEMBERS = [
  { initials: "IM", name: "Inès Moreau", role: "Owner" },
  { initials: "KM", name: "Kofi Mensah", role: "Developer" },
  { initials: "SL", name: "Sana Lee", role: "Viewer" },
];

const iconButton = buttonStyles({
  variant: "ghost",
  size: "icon",
  className: "text-muted-foreground",
});

/** A realistic settings panel where every control is a library component. */
export function SettingsPreview() {
  return (
    <div className="overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-[0_1px_2px_rgb(0_0_0/0.04),0_24px_48px_-24px_rgb(0_0_0/0.18)]">
      <div className="flex items-center gap-3 border-b px-4 py-3 sm:px-5">
        <span className="grid size-8 place-items-center rounded-lg bg-muted font-mono text-xs">
          AC
        </span>
        <div className="mr-auto min-w-0">
          <p className="truncate font-medium text-sm">acme/storefront</p>
          <p className="text-muted-foreground text-xs">Project settings</p>
        </div>
        <Tooltip>
          <TooltipTrigger aria-label="Copy project ID" className={iconButton}>
            <CopyIcon aria-hidden="true" />
          </TooltipTrigger>
          <TooltipContent>Copy project ID</TooltipContent>
        </Tooltip>
        <Menu>
          <MenuTrigger aria-label="More actions" className={iconButton}>
            <EllipsisIcon aria-hidden="true" />
          </MenuTrigger>
          <MenuContent align="end">
            <MenuItem value="rename">
              <PencilIcon aria-hidden="true" />
              Rename
            </MenuItem>
            <MenuItem value="transfer">
              <SendIcon aria-hidden="true" />
              Transfer
            </MenuItem>
            <MenuSeparator />
            <MenuItem value="delete" className="text-destructive [&_svg]:text-destructive">
              <Trash2Icon aria-hidden="true" />
              Delete project
            </MenuItem>
          </MenuContent>
        </Menu>
      </div>

      <Tabs defaultValue="general" className="p-4 sm:p-5">
        <TabsList aria-label="Settings">
          <TabsTab value="general">General</TabsTab>
          <TabsTab value="alerts">Alerts</TabsTab>
          <TabsTab value="members">Members</TabsTab>
        </TabsList>

        <TabsPanel value="general" className="flex min-h-44 flex-col gap-5 pt-1">
          {TOGGLES.map((row) => (
            <label key={row.label} className="flex items-center justify-between gap-6">
              <span className="flex flex-col gap-0.5">
                <span className="font-medium text-sm">{row.label}</span>
                <span className="text-muted-foreground text-xs">{row.hint}</span>
              </span>
              <Switch defaultChecked={row.on} />
            </label>
          ))}
          <Slider defaultValue={4} min={1} max={8} thumbLabel="Concurrent builds">
            <div className="flex items-center justify-between">
              <span className="font-medium text-sm">Concurrent builds</span>
              <SliderValue />
            </div>
          </Slider>
        </TabsPanel>

        <TabsPanel value="alerts" className="flex min-h-44 flex-col gap-3 pt-1">
          <p className="text-muted-foreground text-xs">Email me when…</p>
          {ALERTS.map((alert) => (
            <label key={alert.label} className="flex items-center gap-3 text-sm">
              <Checkbox defaultChecked={alert.on} />
              {alert.label}
            </label>
          ))}
        </TabsPanel>

        <TabsPanel value="members" className="flex min-h-44 flex-col gap-3 pt-1">
          <ul className="flex flex-col gap-3">
            {MEMBERS.map((member) => (
              <li key={member.name} className="flex items-center gap-3">
                <span className="grid size-8 place-items-center rounded-full bg-muted font-medium text-xs">
                  {member.initials}
                </span>
                <span className="mr-auto text-sm">{member.name}</span>
                <span className="text-muted-foreground text-xs">{member.role}</span>
              </li>
            ))}
          </ul>
          <Dialog>
            <DialogTrigger
              className={buttonStyles({
                variant: "outline",
                size: "sm",
                className: "mt-auto self-start",
              })}
            >
              Invite member
            </DialogTrigger>
            <DialogContent>
              <div className="flex flex-col gap-2">
                <DialogTitle>Invite to acme/storefront</DialogTitle>
                <DialogDescription>
                  They get an email with a link to join as a developer.
                </DialogDescription>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="invite-email">Email</Label>
                <Input
                  id="invite-email"
                  type="email"
                  autoComplete="off"
                  placeholder="name@company.com"
                />
              </div>
              <div className="flex justify-end gap-2">
                <DialogClose className={buttonStyles({ variant: "outline" })}>Cancel</DialogClose>
                <DialogClose className={buttonStyles()}>Send invite</DialogClose>
              </div>
            </DialogContent>
          </Dialog>
        </TabsPanel>
      </Tabs>
    </div>
  );
}
