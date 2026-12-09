import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { CopyButton } from "@/components/copy-button";
import { SettingsPreview } from "@/components/home/settings-preview";
import { buttonStyles } from "@/components/kit/button";
import { library } from "@/lib/registry";

const INSTALL = "pnpm add @ui-sdk/react @ui-sdk/core";

const MOTION = [
  { part: "Switch thumb", time: "200 ms", curve: "spring" },
  { part: "Checkbox mark", time: "200 ms", curve: "spring" },
  { part: "Tabs indicator", time: "250 ms", curve: "snappy" },
  { part: "Accordion panel", time: "250 ms", curve: "snappy" },
  { part: "Dialog", time: "250 ms in, 150 ms out", curve: "snappy" },
  { part: "Popover, menu", time: "150–200 ms", curve: "snappy" },
  { part: "Tooltip", time: "150 ms, instant in a group", curve: "snappy" },
  { part: "Reduced motion", time: "0.01 ms", curve: "none" },
];

const reveal =
  "animate-in fade-in slide-in-from-bottom-2 fill-mode-backwards duration-500 ease-snappy";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="mx-auto grid w-full max-w-6xl gap-12 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16 lg:pt-24">
        <div className="flex min-w-0 flex-col items-start gap-6">
          <p className={`${reveal} font-mono text-muted-foreground text-xs`}>
            EntApex UI 0.1 · built on @ui-sdk/react
          </p>
          <h1
            className={`${reveal} text-balance font-semibold text-4xl leading-[1.05] tracking-tighter delay-75 sm:text-5xl lg:text-6xl`}
          >
            React components with motion that gets out of the way.
          </h1>
          <p className={`${reveal} max-w-lg text-pretty text-lg text-muted-foreground delay-150`}>
            EntApex UI styles the headless parts of ui-sdk with Tailwind. Every open, close and
            toggle is a CSS transition of 150 to 250 ms, and nothing moves when your system asks for
            less.
          </p>
          <div className={`${reveal} flex w-full flex-wrap items-center gap-3 delay-200`}>
            <Link href="/components" className={buttonStyles({ size: "lg" })}>
              Browse components
            </Link>
            <div className="flex h-11 min-w-0 max-w-full items-center gap-2 rounded-xl border bg-card pr-1 pl-4 font-mono text-sm shadow-xs">
              <span aria-hidden="true" className="select-none text-muted-foreground">
                $
              </span>
              <code className="truncate">{INSTALL}</code>
              <CopyButton text={INSTALL} label="Copy install command" />
            </div>
          </div>
        </div>

        <figure className={`${reveal} flex min-w-0 flex-col gap-3 delay-300`}>
          <div className="rounded-3xl border border-panel-border bg-panel p-2 sm:p-3">
            <SettingsPreview />
          </div>
          <figcaption className="px-2 text-muted-foreground text-xs">
            Live. Every control in this panel is an EntApex UI component.
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="components" className="border-t">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_2fr]">
          <div className="flex flex-col gap-3">
            <h2 id="components" className="font-semibold text-2xl tracking-tight">
              {library.length} components
            </h2>
            <p className="max-w-sm text-muted-foreground">
              Each one is a file you copy into your app: ui-sdk parts plus Tailwind classes. Open
              one to try it and read its source.
            </p>
          </div>
          <ol className="divide-y border-y">
            {library.map((item, index) => (
              <li key={item.slug}>
                <Link
                  href={`/components/${item.slug}`}
                  className="group grid grid-cols-[2rem_1fr_auto] items-center gap-4 py-4 transition-colors hover:bg-accent/60 sm:px-2"
                >
                  <span className="font-mono text-muted-foreground text-xs tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="font-medium">{item.name}</span>
                    <span className="truncate text-muted-foreground text-sm">
                      {item.description}
                    </span>
                  </span>
                  <span className="flex items-center gap-3">
                    <code className="font-mono text-muted-foreground text-xs max-md:hidden">
                      @ui-sdk/react/{item.slug}
                    </code>
                    <ArrowRightIcon
                      aria-hidden="true"
                      className="size-4 text-muted-foreground transition-[translate,color] duration-200 ease-snappy group-hover:translate-x-1 group-hover:text-foreground"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="motion" className="border-t">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_2fr]">
          <div className="flex flex-col gap-3">
            <h2 id="motion" className="font-semibold text-2xl tracking-tight">
              Motion, measured
            </h2>
            <p className="max-w-sm text-muted-foreground">
              Most moves are transform and opacity, which the browser keeps off the main thread.
              Exits finish before anything unmounts, so nothing pops out of existence.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <table className="w-full text-sm">
              <thead className="text-left text-muted-foreground text-xs">
                <tr className="border-b">
                  <th scope="col" className="py-2 font-normal">
                    Part
                  </th>
                  <th scope="col" className="py-2 font-normal">
                    Duration
                  </th>
                  <th scope="col" className="py-2 text-right font-normal">
                    Curve
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {MOTION.map((row) => (
                  <tr key={row.part}>
                    <td className="py-3 pr-4">{row.part}</td>
                    <td className="py-3 pr-4 font-mono text-xs tabular-nums">{row.time}</td>
                    <td className="py-3 text-right font-mono text-muted-foreground text-xs">
                      {row.curve}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="font-mono text-muted-foreground text-xs">
              snappy = cubic-bezier(0.2, 0.9, 0.1, 1) · spring = cubic-bezier(0.34, 1.56, 0.64, 1)
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
