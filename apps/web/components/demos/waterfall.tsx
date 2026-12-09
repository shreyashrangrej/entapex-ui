import type { WaterfallData } from "@ui-sdk/react/waterfall";
import {
  Waterfall,
  WaterfallAxis,
  WaterfallBar,
  WaterfallColumnHeader,
  WaterfallHeaderRow,
  WaterfallIndicator,
  WaterfallRow,
  WaterfallRowHeader,
} from "@/components/kit/waterfall";

// A page load: the script starts two API calls, which show when you expand it.
const requests: WaterfallData = [
  { value: "document", label: "/dashboard", start: 0, duration: 182 },
  { value: "styles", label: "app.css", start: 190, duration: 96 },
  {
    value: "script",
    label: "app.js",
    start: 192,
    duration: 410,
    children: [
      { value: "user", label: "api/user", start: 610, duration: 140 },
      { value: "projects", label: "api/projects", start: 618, duration: 260 },
    ],
  },
  { value: "font", label: "inter.woff2", start: 300, duration: 220 },
  { value: "hero", label: "hero.avif", start: 640, duration: 300 },
];

// Every row, parents before their children; the waterfall hides those of collapsed spans.
const rows = requests.flatMap((request) => [request, ...(request.children ?? [])]);

export function WaterfallDemo() {
  return (
    <div className="min-h-72 w-full max-w-md">
      <Waterfall
        aria-label="Network requests"
        items={requests}
        defaultExpanded={["script"]}
        format={{ style: "unit", unit: "millisecond", unitDisplay: "narrow" }}
      >
        <WaterfallHeaderRow>
          <WaterfallColumnHeader>Request</WaterfallColumnHeader>
          <WaterfallColumnHeader aria-label="Timeline">
            <WaterfallAxis maxTicks={4} />
          </WaterfallColumnHeader>
        </WaterfallHeaderRow>
        {rows.map((request) => (
          <WaterfallRow key={request.value} value={request.value}>
            <WaterfallRowHeader>
              {request.children && <WaterfallIndicator />}
              {request.label}
            </WaterfallRowHeader>
            <WaterfallBar />
          </WaterfallRow>
        ))}
      </Waterfall>
    </div>
  );
}
