"use client";

import { useState } from "react";
import type { RevenuePoint } from "./data";

type ChartMetric = "revenue" | "orders";

type RevenueChartProps = {
  series: readonly RevenuePoint[];
  metric: ChartMetric;
  yMax: number;
  yTicks: readonly number[];
  periodLabel: string;
  priorTotal: string;
  dailyAvg: string;
  peakLabel: string;
  peakValue: string;
  netMargin: string;
};

const WIDTH = 640;
const HEIGHT = 248;
const PAD = { top: 18, right: 16, bottom: 32, left: 54 };
const PLOT_W = WIDTH - PAD.left - PAD.right;
const PLOT_H = HEIGHT - PAD.top - PAD.bottom;

function formatAxisTick(value: number, metric: ChartMetric) {
  if (metric === "orders") return String(value);
  if (value === 0) return "$0";
  if (value >= 1000) {
    const k = value / 1000;
    return `$${Number.isInteger(k) ? k : k.toFixed(1)}k`;
  }
  return `$${value}`;
}

function formatMetricValue(value: number, metric: ChartMetric) {
  if (metric === "orders") return `${value.toLocaleString("en-US")} orders`;
  return `$${value.toLocaleString("en-US")}`;
}

/** Builds a smooth monotone-like cubic Bezier path through chart coordinates. */
function buildSmoothPath(points: readonly { x: number; y: number }[]) {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  const segments = [`M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(i - 1, 0)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(i + 2, points.length - 1)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = Math.min(PAD.top + PLOT_H, Math.max(PAD.top, p1.y + (p2.y - p0.y) / 6));
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = Math.min(PAD.top + PLOT_H, Math.max(PAD.top, p2.y - (p3.y - p1.y) / 6));
    segments.push(
      `C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`,
    );
  }
  return segments.join(" ");
}

export function RevenueChart({
  series,
  metric,
  yMax,
  yTicks,
  periodLabel,
  priorTotal,
  dailyAvg,
  peakLabel,
  peakValue,
  netMargin,
}: RevenueChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const coords = series.map((point, index) => {
    const x =
      series.length === 1
        ? PAD.left + PLOT_W / 2
        : PAD.left + (index / (series.length - 1)) * PLOT_W;
    const raw = metric === "orders" ? point.orders : point.amount;
    const priorRaw =
      metric === "orders"
        ? Math.round(point.orders * (point.priorAmount / Math.max(point.amount, 1)))
        : point.priorAmount;
    const y = PAD.top + PLOT_H - (raw / yMax) * PLOT_H;
    const priorY = PAD.top + PLOT_H - (priorRaw / yMax) * PLOT_H;
    return { ...point, x, y, priorY, value: raw, priorValue: priorRaw };
  });

  const linePath = buildSmoothPath(coords);
  const priorPath = buildSmoothPath(coords.map((c) => ({ x: c.x, y: c.priorY })));
  const baselineY = (PAD.top + PLOT_H).toFixed(1);
  const firstX = coords[0]?.x.toFixed(1) ?? String(PAD.left);
  const lastX = coords[coords.length - 1]?.x.toFixed(1) ?? String(PAD.left + PLOT_W);
  const areaPath = linePath ? `${linePath} L ${lastX} ${baselineY} L ${firstX} ${baselineY} Z` : "";

  const activePoint = activeIndex !== null ? coords[activeIndex] : null;
  const latestPoint = coords[coords.length - 1];
  const displayPoint = activePoint ?? latestPoint;
  const pctDelta =
    displayPoint && displayPoint.priorValue > 0
      ? (((displayPoint.value - displayPoint.priorValue) / displayPoint.priorValue) * 100).toFixed(
          1,
        )
      : "0.0";

  return (
    <div className="flex flex-col gap-3">
      <div className="flex min-h-6 flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-3 text-muted-foreground">
          <span>{periodLabel}</span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="h-0.5 w-3 rounded-full bg-brand" />
            <span>Current</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="h-0 w-3 border-faint border-t border-dashed" />
            <span>Prior period</span>
          </span>
        </div>

        {displayPoint && (
          <div className="flex items-center gap-2 font-mono text-muted-foreground tabular-nums">
            <span className="text-foreground">{displayPoint.label}</span>
            <span>·</span>
            <span className="font-semibold text-foreground">
              {formatMetricValue(displayPoint.value, metric)}
            </span>
            <span className="hidden sm:inline">
              (prior {formatMetricValue(displayPoint.priorValue, metric)})
            </span>
            <span
              className={
                Number(pctDelta) >= 0
                  ? "rounded bg-success-soft px-1.5 py-0.5 text-success-foreground"
                  : "rounded bg-destructive/10 px-1.5 py-0.5 text-destructive"
              }
            >
              {Number(pctDelta) >= 0 ? `+${pctDelta}%` : `${pctDelta}%`}
            </span>
          </div>
        )}
      </div>

      <svg
        role="img"
        aria-label={`${metric === "orders" ? "Order volume" : "Revenue"} trend for ${periodLabel}`}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="aspect-[640/248] h-auto w-full select-none overflow-visible sm:h-60"
        onMouseLeave={() => setActiveIndex(null)}
      >
        {yTicks.map((tick) => {
          const y = PAD.top + PLOT_H - (tick / yMax) * PLOT_H;
          return (
            <g key={tick}>
              <line
                x1={PAD.left}
                y1={y}
                x2={WIDTH - PAD.right}
                y2={y}
                className="stroke-border"
                strokeWidth="1"
                strokeDasharray={tick === 0 ? undefined : "3 3"}
              />
              <text
                x={PAD.left - 10}
                y={y + 4}
                textAnchor="end"
                className="fill-muted-foreground font-mono text-[11px] tabular-nums"
              >
                {formatAxisTick(tick, metric)}
              </text>
            </g>
          );
        })}

        {areaPath && <path d={areaPath} className="fill-brand-soft/65" />}

        {priorPath && (
          <path
            d={priorPath}
            fill="none"
            className="stroke-faint/65"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
        )}

        {linePath && (
          <path
            d={linePath}
            fill="none"
            className="stroke-brand"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {activePoint && (
          <line
            x1={activePoint.x}
            y1={PAD.top}
            x2={activePoint.x}
            y2={PAD.top + PLOT_H}
            className="stroke-brand/45"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
        )}

        {coords.map((point, index) => {
          const isActive = activeIndex === index;
          return (
            <g key={point.label}>
              {point.axisLabel && (
                <text
                  x={point.x}
                  y={HEIGHT - 8}
                  textAnchor={
                    index === 0 ? "start" : index === coords.length - 1 ? "end" : "middle"
                  }
                  className="fill-muted-foreground font-mono text-[11px]"
                >
                  {point.axisLabel}
                </text>
              )}
              {isActive && (
                <circle
                  cx={point.x}
                  cy={point.priorY}
                  r={3}
                  className="fill-card stroke-faint"
                  strokeWidth="1.5"
                />
              )}
              <circle
                cx={point.x}
                cy={point.y}
                r={isActive ? 5 : 3}
                className={
                  isActive
                    ? "fill-brand stroke-card"
                    : "fill-card stroke-brand transition-colors duration-150"
                }
                strokeWidth="2"
              />
              {/* Invisible wide hit target so hovering any column selects the nearest point. */}
              {/* biome-ignore lint/a11y/noStaticElementInteractions: pointer-only highlight inside a role="img" chart that is labelled as a whole */}
              <rect
                x={point.x - PLOT_W / Math.max(coords.length * 2, 1)}
                y={PAD.top}
                width={PLOT_W / Math.max(coords.length, 1)}
                height={PLOT_H}
                fill="transparent"
                onMouseEnter={() => setActiveIndex(index)}
              />
            </g>
          );
        })}
      </svg>

      <div className="grid grid-cols-2 gap-3 border-t pt-3.5 text-xs sm:grid-cols-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">Peak day ({peakLabel})</span>
          <span className="font-mono font-semibold text-foreground tabular-nums">{peakValue}</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">Daily average</span>
          <span className="font-mono font-semibold text-foreground tabular-nums">{dailyAvg}</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">Prior period</span>
          <span className="font-mono font-semibold text-foreground tabular-nums">{priorTotal}</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">Net margin</span>
          <span className="font-mono font-semibold text-success-foreground tabular-nums">
            {netMargin}
          </span>
        </div>
      </div>
    </div>
  );
}

/** Compact inline KPI sparkline using theme tokens only. */
export function KpiSparkline({
  values,
  positive,
}: {
  values: readonly number[];
  positive: boolean;
}) {
  const w = 84;
  const h = 28;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(max - min, 1);

  const pts = values.map((v, idx) => {
    const x = values.length === 1 ? w / 2 : (idx / (values.length - 1)) * (w - 4) + 2;
    const y = h - 3 - ((v - min) / span) * (h - 6);
    return { x, y };
  });

  const d = buildSmoothPath(pts);
  const last = pts[pts.length - 1];

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${w} ${h}`}
      className="h-7 w-20 shrink-0 overflow-visible"
    >
      <path
        d={d}
        fill="none"
        className={positive ? "stroke-brand" : "stroke-destructive"}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {last && (
        <circle
          cx={last.x}
          cy={last.y}
          r="2.5"
          className={positive ? "fill-brand" : "fill-destructive"}
        />
      )}
    </svg>
  );
}
