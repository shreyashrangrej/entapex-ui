import type { ReactNode } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
} from "@/components/kit/carousel";

const highlights: Array<{ title: string; text: string; art: ReactNode }> = [
  {
    title: "Search inside files",
    text: "Search now matches what's in your documents, not only their names.",
    art: (
      <>
        <rect x="60" y="40" width="150" height="100" rx="10" className="fill-card stroke-border" />
        <rect x="78" y="62" width="90" height="8" rx="4" className="fill-brand/30" />
        <rect x="78" y="80" width="110" height="8" rx="4" className="fill-brand/30" />
        <rect x="78" y="98" width="70" height="8" rx="4" className="fill-brand/30" />
        <circle cx="215" cy="110" r="28" className="fill-muted/80 stroke-brand" strokeWidth="10" />
        <path d="M235 130l26 26" className="stroke-brand" strokeWidth="12" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: "Uploads that resume",
    text: "A dropped connection picks up where it stopped, even for big videos.",
    art: (
      <>
        <path
          d="M100 130a34 34 0 0 1 4-68 46 46 0 0 1 88-6 38 38 0 0 1 28 74z"
          className="fill-card stroke-border"
        />
        <path
          d="M160 128V82m-20 20 20-20 20 20"
          fill="none"
          className="stroke-brand"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  {
    title: "Shared folders",
    text: "Invite a team to a folder, and everyone sees new files as they land.",
    art: (
      <>
        <path d="M70 60h60l14 14h106v70H70z" className="fill-brand/35" />
        <circle cx="140" cy="108" r="18" className="fill-card" />
        <circle cx="180" cy="108" r="18" className="fill-card" />
        <circle cx="160" cy="98" r="18" className="fill-brand" />
      </>
    ),
  },
  {
    title: "Faster previews",
    text: "Large PDFs and images open in under a second on most connections.",
    art: (
      <>
        <rect x="90" y="36" width="140" height="108" rx="10" className="fill-card stroke-border" />
        <path d="M110 124l34-40 26 28 18-18 22 30z" className="fill-brand/35" />
        <path d="M200 46l-14 30h16l-12 30 34-42h-18l12-18z" className="fill-brand" />
      </>
    ),
  },
];

export function CarouselDemo() {
  return (
    <Carousel aria-label="Release highlights" className="max-w-sm">
      <CarouselViewport>
        <CarouselContent className="gap-4">
          {highlights.map((slide) => (
            <CarouselItem key={slide.title}>
              <figure className="overflow-hidden rounded-xl border bg-card">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 180"
                  className="aspect-video w-full select-none border-b bg-muted/60"
                >
                  {slide.art}
                </svg>
                <figcaption className="flex min-h-24 flex-col gap-1 p-(--surface-p)">
                  <span className="font-medium text-sm">{slide.title}</span>
                  <span className="text-muted-foreground text-sm">{slide.text}</span>
                </figcaption>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
      </CarouselViewport>
      <div className="flex items-center justify-between">
        <CarouselPrevious />
        <CarouselIndicatorGroup aria-label="Choose a highlight">
          {highlights.map((slide) => (
            <CarouselIndicator key={slide.title} aria-label={slide.title} />
          ))}
        </CarouselIndicatorGroup>
        <CarouselNext />
      </div>
    </Carousel>
  );
}
