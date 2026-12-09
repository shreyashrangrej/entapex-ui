import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/kit/tabs";

const panels = [
  {
    value: "overview",
    label: "Overview",
    text: "The launch is on track for Friday, with 4 of 6 tasks done.",
  },
  {
    value: "activity",
    label: "Activity",
    text: "Inès deployed to production and Kofi left a review.",
  },
  {
    value: "settings",
    label: "Settings",
    text: "Rename the project, move it to another team or archive it.",
  },
];

export function TabsDemo() {
  return (
    <Tabs defaultValue="overview" className="max-w-sm">
      <TabsList aria-label="Project">
        {panels.map((panel) => (
          <TabsTab key={panel.value} value={panel.value}>
            {panel.label}
          </TabsTab>
        ))}
      </TabsList>
      {panels.map((panel) => (
        <TabsPanel
          key={panel.value}
          value={panel.value}
          className="min-h-20 rounded-xl border bg-card p-4 text-sm"
        >
          {panel.text}
        </TabsPanel>
      ))}
    </Tabs>
  );
}
