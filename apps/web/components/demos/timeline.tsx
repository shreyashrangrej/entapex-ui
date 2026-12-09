import { CheckIcon } from "lucide-react";
import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@/components/kit/timeline";

const steps = [
  {
    title: "Build finished",
    dateTime: "2026-12-09T14:02",
    time: "2:02 PM",
    description: "Compiled in 48 s, bundle 212 kB.",
    status: "complete",
  },
  {
    title: "Checks passed",
    dateTime: "2026-12-09T14:06",
    time: "2:06 PM",
    description: "312 tests and the size budget.",
    status: "complete",
  },
  {
    title: "Deploying to production",
    dateTime: "2026-12-09T14:07",
    time: "2:07 PM",
    description: "In progress: live in 3 of 5 regions.",
    status: "current",
  },
  {
    title: "Health checks",
    dateTime: "2026-12-09T14:15",
    time: "~2:15 PM",
    description: "Up next: 10 minutes of error-rate watch.",
    status: "upcoming",
  },
] as const;

export function TimelineDemo() {
  return (
    <Timeline aria-label="Deploy v2.4.1" className="max-w-sm">
      {steps.map((step) => (
        <TimelineItem key={step.title} status={step.status}>
          <TimelineMarker>
            {step.status === "complete" && <CheckIcon aria-hidden="true" />}
          </TimelineMarker>
          <TimelineConnector />
          <TimelineTitle>{step.title}</TimelineTitle>
          <TimelineTime dateTime={step.dateTime}>{step.time}</TimelineTime>
          <TimelineDescription>{step.description}</TimelineDescription>
        </TimelineItem>
      ))}
    </Timeline>
  );
}
