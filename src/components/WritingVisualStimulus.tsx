import React from 'react';
import { ArrowRight, RefreshCw } from 'lucide-react';
import type {
  WritingBarChartData,
  WritingLineGraphData,
  WritingMapData,
  WritingMixedData,
  WritingPieChartData,
  WritingProcessData,
  WritingTableData,
  WritingTask,
  WritingVisualData,
} from '../types/ielts';
import { getWritingTaskImageUrl } from '../utils/writingLibrary';

const DEFAULT_SERIES_COLORS = [
  '#1d4e89', // deep exam blue
  '#c2410c', // muted amber-rust
  '#0f766e', // deep teal
  '#6d28d9', // academic violet
  '#b91c1c', // crimson
  '#374151', // slate gray
  '#047857', // emerald
];

function computeNiceScale(
  values: number[],
  explicitMin?: number,
  explicitMax?: number,
  explicitStep?: number
): { min: number; max: number; step: number; ticks: number[] } {
  const finite = values.filter((v) => Number.isFinite(v));
  const dataMax = finite.length > 0 ? Math.max(...finite) : 100;
  const dataMin = finite.length > 0 ? Math.min(...finite) : 0;
  const min = explicitMin !== undefined ? explicitMin : Math.min(0, dataMin);

  let max = explicitMax !== undefined ? explicitMax : dataMax;
  if (max <= min) max = min + 10;

  let step = explicitStep;
  if (!step || step <= 0) {
    const rawStep = (max - min) / 5;
    const magnitude = Math.pow(10, Math.floor(Math.log10(rawStep || 1)));
    const normalized = rawStep / magnitude;
    if (normalized <= 1) step = 1 * magnitude;
    else if (normalized <= 2) step = 2 * magnitude;
    else if (normalized <= 2.5) step = 2.5 * magnitude;
    else if (normalized <= 5) step = 5 * magnitude;
    else step = 10 * magnitude;
  }

  const roundedMax =
    explicitMax !== undefined ? explicitMax : Math.ceil(max / step) * step;

  const ticks: number[] = [];
  for (let v = min; v <= roundedMax + step * 0.001; v += step) {
    ticks.push(Number(v.toFixed(4)));
  }

  return { min, max: roundedMax, step, ticks };
}

function formatTick(value: number): string {
  if (Math.abs(value) >= 1000) return value.toLocaleString();
  if (Number.isInteger(value)) return String(value);
  return String(Number(value.toFixed(2)));
}

function BarPanelSvg({
  title,
  subtitle,
  unit,
  yMax,
  yStep,
  categories,
  series,
  layout = 'grouped',
  showValues = true,
}: {
  title?: string;
  subtitle?: string;
  unit?: string;
  yMax?: number;
  yStep?: number;
  categories: string[];
  series: Array<{ name: string; color?: string; values: Array<number | null> }>;
  layout?: 'grouped' | 'stacked';
  showValues?: boolean;
}) {
  const allValues: number[] = [];
  if (layout === 'stacked') {
    categories.forEach((_, ci) => {
      const sum = series.reduce((acc, s) => acc + (s.values[ci] ?? 0), 0);
      allValues.push(sum);
    });
  } else {
    series.forEach((s) =>
      s.values.forEach((v) => {
        if (v !== null && Number.isFinite(v)) allValues.push(v);
      })
    );
  }

  const scale = computeNiceScale(allValues, 0, yMax, yStep);
  const width = 640;
  const height = 285;
  const padLeft = 52;
  const padRight = 20;
  const padTop = 28;
  const padBottom = 56;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const catCount = Math.max(1, categories.length);
  const catBand = plotW / catCount;
  const groupPad = Math.max(10, catBand * 0.22);
  const innerW = Math.max(12, catBand - groupPad);
  const barCount = layout === 'stacked' ? 1 : Math.max(1, series.length);
  const barGap = barCount > 1 ? 3 : 0;
  const barW = Math.max(8, (innerW - barGap * (barCount - 1)) / barCount);

  const yPos = (val: number) =>
    padTop + plotH - ((val - scale.min) / (scale.max - scale.min)) * plotH;

  return (
    <div className="space-y-2">
      {(title || subtitle) && (
        <div className="text-center space-y-0.5">
          {title && (
            <h4 className="text-sm font-bold text-gray-900 leading-snug">{title}</h4>
          )}
          {subtitle && <p className="text-[11px] text-gray-600">{subtitle}</p>}
        </div>
      )}

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto block bg-white"
        role="img"
        aria-label={title || 'Bar chart'}
      >
        {/* Horizontal gridlines + Y ticks */}
        {scale.ticks.map((tick) => {
          const y = yPos(tick);
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke={tick === scale.min ? '#374151' : '#e5e7eb'}
                strokeWidth={tick === scale.min ? 1.2 : 1}
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                fontSize={11}
                fill="#4b5563"
              >
                {formatTick(tick)}
              </text>
            </g>
          );
        })}

        {unit && (
          <text
            x={8}
            y={14}
            textAnchor="start"
            fontSize={10.5}
            fontWeight={600}
            fill="#4b5563"
          >
            {unit}
          </text>
        )}

        {/* Bars */}
        {categories.map((cat, ci) => {
          const groupStartX = padLeft + ci * catBand + groupPad / 2;
          const catCenterX = padLeft + ci * catBand + catBand / 2;
          let stackedCursor = 0;

          return (
            <g key={`${cat}-${ci}`}>
              {series.map((s, si) => {
                const rawVal = s.values[ci];
                if (rawVal === null || rawVal === undefined || !Number.isFinite(rawVal)) {
                  return null;
                }
                const color =
                  s.color || DEFAULT_SERIES_COLORS[si % DEFAULT_SERIES_COLORS.length];

                if (layout === 'stacked') {
                  const yBottom = yPos(stackedCursor);
                  stackedCursor += rawVal;
                  const yTop = yPos(stackedCursor);
                  const h = Math.max(0, yBottom - yTop);
                  return (
                    <g key={`${s.name}-${si}`}>
                      <rect
                        x={groupStartX}
                        y={yTop}
                        width={innerW}
                        height={h}
                        fill={color}
                      />
                      {showValues && h >= 14 && (
                        <text
                          x={catCenterX}
                          y={yTop + h / 2 + 4}
                          textAnchor="middle"
                          fontSize={10}
                          fontWeight={600}
                          fill="#ffffff"
                        >
                          {formatTick(rawVal)}
                        </text>
                      )}
                    </g>
                  );
                }

                const x = groupStartX + si * (barW + barGap);
                const y = yPos(rawVal);
                const h = Math.max(0, yPos(scale.min) - y);
                return (
                  <g key={`${s.name}-${si}`}>
                    <rect x={x} y={y} width={barW} height={h} fill={color} rx={1} />
                    {showValues && (
                      <text
                        x={x + barW / 2}
                        y={Math.max(12, y - 4)}
                        textAnchor="middle"
                        fontSize={barCount > 3 ? 9 : 10}
                        fontWeight={600}
                        fill="#1f2937"
                      >
                        {formatTick(rawVal)}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* X-axis label */}
              {(() => {
                const words = cat.trim().split(/\s+/);
                if (cat.length > 14 && words.length >= 2) {
                  const mid = Math.ceil(words.length / 2);
                  const line1 = words.slice(0, mid).join(' ');
                  const line2 = words.slice(mid).join(' ');
                  return (
                    <text
                      x={catCenterX}
                      y={padTop + plotH + 17}
                      textAnchor="middle"
                      fontSize={10.5}
                      fill="#1f2937"
                    >
                      <tspan x={catCenterX} dy={0}>
                        {line1}
                      </tspan>
                      <tspan x={catCenterX} dy={12.5}>
                        {line2}
                      </tspan>
                    </text>
                  );
                }
                return (
                  <text
                    x={catCenterX}
                    y={padTop + plotH + 18}
                    textAnchor="middle"
                    fontSize={cat.length > 14 ? 9.5 : 11}
                    fill="#1f2937"
                  >
                    {cat.length > 18 ? `${cat.slice(0, 17)}…` : cat}
                  </text>
                );
              })()}
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      {series.length > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-1 text-[11px] text-gray-800">
          {series.map((s, si) => (
            <div key={s.name} className="inline-flex items-center gap-1.5">
              <span
                className="w-3 h-3 inline-block shrink-0"
                style={{
                  backgroundColor:
                    s.color || DEFAULT_SERIES_COLORS[si % DEFAULT_SERIES_COLORS.length],
                }}
              />
              <span>{s.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function BarChartRenderer({ data }: { data: WritingBarChartData }) {
  if (data.panels && data.panels.length > 0) {
    return (
      <div className="space-y-5">
        {data.title && (
          <h3 className="text-sm font-bold text-gray-900 text-center">{data.title}</h3>
        )}
        <div className="grid grid-cols-1 gap-5">
          {data.panels.map((panel, idx) => (
            <div key={idx} className="border border-gray-200 p-3">
              <BarPanelSvg
                title={panel.title}
                subtitle={panel.subtitle}
                unit={panel.unit}
                yMax={panel.yMax}
                yStep={panel.yStep}
                categories={panel.categories}
                series={panel.series}
                showValues={panel.showValues ?? data.showValues ?? true}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <BarPanelSvg
      title={data.title}
      subtitle={data.subtitle}
      unit={data.unit}
      yMax={data.yMax}
      yStep={data.yStep}
      categories={data.categories}
      series={data.series}
      layout={data.layout}
      showValues={data.showValues ?? true}
    />
  );
}

function LineGraphRenderer({ data }: { data: WritingLineGraphData }) {
  const leftVals = data.series.flatMap((s) =>
    s.values.filter((v): v is number => v !== null && Number.isFinite(v))
  );
  const leftScale = computeNiceScale(leftVals, data.yMin, data.yMax, data.yStep);

  const rightVals = data.secondaryAxis
    ? data.secondaryAxis.series.flatMap((s) =>
        s.values.filter((v): v is number => v !== null && Number.isFinite(v))
      )
    : [];
  const rightScale = data.secondaryAxis
    ? computeNiceScale(
        rightVals,
        data.secondaryAxis.yMin,
        data.secondaryAxis.yMax,
        data.secondaryAxis.yStep
      )
    : null;

  const width = 640;
  const height = 295;
  const padLeft = 52;
  const padRight = data.secondaryAxis ? 56 : 24;
  const padTop = 28;
  const padBottom = 50;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const xCount = Math.max(1, data.xLabels.length);
  const xPos = (idx: number) =>
    xCount === 1 ? padLeft + plotW / 2 : padLeft + (idx / (xCount - 1)) * plotW;
  const yPosLeft = (val: number) =>
    padTop + plotH - ((val - leftScale.min) / (leftScale.max - leftScale.min)) * plotH;
  const yPosRight = (val: number) =>
    rightScale
      ? padTop +
        plotH -
        ((val - rightScale.min) / (rightScale.max - rightScale.min)) * plotH
      : padTop;

  const buildSegments = (
    values: Array<number | null>,
    yFn: (v: number) => number
  ): string[] => {
    const segments: string[] = [];
    let current: string[] = [];
    values.forEach((v, idx) => {
      if (v === null || v === undefined || !Number.isFinite(v)) {
        if (current.length > 0) {
          segments.push(current.join(' '));
          current = [];
        }
        return;
      }
      current.push(`${current.length === 0 ? 'M' : 'L'} ${xPos(idx)} ${yFn(v)}`);
    });
    if (current.length > 0) segments.push(current.join(' '));
    return segments;
  };

  const legendItems = [
    ...data.series.map((s, idx) => ({
      name: s.name,
      color: s.color || DEFAULT_SERIES_COLORS[idx % DEFAULT_SERIES_COLORS.length],
      dashed: false,
    })),
    ...(data.secondaryAxis?.series.map((s, idx) => ({
      name: s.name,
      color:
        s.color ||
        DEFAULT_SERIES_COLORS[(data.series.length + idx) % DEFAULT_SERIES_COLORS.length],
      dashed: true,
    })) ?? []),
  ];

  return (
    <div className="space-y-2">
      {(data.title || data.subtitle) && (
        <div className="text-center space-y-0.5">
          {data.title && <h4 className="text-sm font-bold text-gray-900">{data.title}</h4>}
          {data.subtitle && <p className="text-[11px] text-gray-600">{data.subtitle}</p>}
        </div>
      )}

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto block bg-white"
        role="img"
        aria-label={data.title || 'Line graph'}
      >
        {leftScale.ticks.map((tick) => {
          const y = yPosLeft(tick);
          return (
            <g key={`l-${tick}`}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke={tick === leftScale.min ? '#374151' : '#e5e7eb'}
                strokeWidth={tick === leftScale.min ? 1.2 : 1}
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                fontSize={11}
                fill="#4b5563"
              >
                {formatTick(tick)}
              </text>
            </g>
          );
        })}

        {rightScale &&
          rightScale.ticks.map((tick) => {
            const y = yPosRight(tick);
            return (
              <text
                key={`r-${tick}`}
                x={width - padRight + 8}
                y={y + 4}
                textAnchor="start"
                fontSize={11}
                fill="#4b5563"
              >
                {formatTick(tick)}
              </text>
            );
          })}

        {data.unit && (
          <text
            x={8}
            y={14}
            textAnchor="start"
            fontSize={10.5}
            fontWeight={600}
            fill="#4b5563"
          >
            {data.unit}
          </text>
        )}

        {data.secondaryAxis?.unit && (
          <text
            x={width - 8}
            y={14}
            textAnchor="end"
            fontSize={10.5}
            fontWeight={600}
            fill="#4b5563"
          >
            {data.secondaryAxis.unit}
          </text>
        )}

        {/* X axis ticks */}
        {data.xLabels.map((label, idx) => (
          <g key={`${label}-${idx}`}>
            <line
              x1={xPos(idx)}
              y1={padTop}
              x2={xPos(idx)}
              y2={padTop + plotH}
              stroke="#f3f4f6"
              strokeWidth={1}
            />
            <text
              x={xPos(idx)}
              y={padTop + plotH + 18}
              textAnchor="middle"
              fontSize={11}
              fill="#1f2937"
            >
              {label}
            </text>
          </g>
        ))}

        {/* Primary series */}
        {data.series.map((s, si) => {
          const color =
            s.color || DEFAULT_SERIES_COLORS[si % DEFAULT_SERIES_COLORS.length];
          return (
            <g key={`ps-${s.name}`}>
              {buildSegments(s.values, yPosLeft).map((d, segIdx) => (
                <path
                  key={segIdx}
                  d={d}
                  fill="none"
                  stroke={color}
                  strokeWidth={2.3}
                />
              ))}
              {s.values.map((v, vi) =>
                v === null || v === undefined || !Number.isFinite(v) ? null : (
                  <circle
                    key={vi}
                    cx={xPos(vi)}
                    cy={yPosLeft(v)}
                    r={3.2}
                    fill={color}
                    stroke="#ffffff"
                    strokeWidth={1}
                  />
                )
              )}
            </g>
          );
        })}

        {/* Secondary axis series */}
        {data.secondaryAxis &&
          data.secondaryAxis.series.map((s, si) => {
            const color =
              s.color ||
              DEFAULT_SERIES_COLORS[
                (data.series.length + si) % DEFAULT_SERIES_COLORS.length
              ];
            return (
              <g key={`ss-${s.name}`}>
                {buildSegments(s.values, yPosRight).map((d, segIdx) => (
                  <path
                    key={segIdx}
                    d={d}
                    fill="none"
                    stroke={color}
                    strokeWidth={2.2}
                    strokeDasharray="6 4"
                  />
                ))}
                {s.values.map((v, vi) =>
                  v === null || v === undefined || !Number.isFinite(v) ? null : (
                    <rect
                      key={vi}
                      x={xPos(vi) - 3}
                      y={yPosRight(v) - 3}
                      width={6}
                      height={6}
                      fill={color}
                      stroke="#ffffff"
                      strokeWidth={1}
                    />
                  )
                )}
              </g>
            );
          })}

        {data.xLabel && (
          <text
            x={padLeft + plotW / 2}
            y={height - 10}
            textAnchor="middle"
            fontSize={11}
            fontWeight={600}
            fill="#4b5563"
          >
            {data.xLabel}
          </text>
        )}
      </svg>

      {legendItems.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-1 text-[11px] text-gray-800">
          {legendItems.map((item) => (
            <div key={item.name} className="inline-flex items-center gap-1.5">
              <span
                className="inline-block w-5 border-t-2"
                style={{
                  borderColor: item.color,
                  borderStyle: item.dashed ? 'dashed' : 'solid',
                }}
              />
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function TableRenderer({ data }: { data: WritingTableData }) {
  return (
    <div className="space-y-4">
      {data.title && (
        <h4 className="text-sm font-bold text-gray-900 text-center">{data.title}</h4>
      )}
      {data.tables.map((tbl, tIdx) => (
        <div key={tIdx} className="space-y-1.5">
          {tbl.title && (
            <h5 className="text-xs font-bold text-gray-800 uppercase tracking-wide">
              {tbl.title}
            </h5>
          )}
          {tbl.subtitle && <p className="text-[11px] text-gray-600">{tbl.subtitle}</p>}
          <div className="overflow-x-auto border border-gray-300">
            <table className="w-full text-xs text-gray-900 border-collapse">
              <thead>
                <tr className="bg-gray-100 border-b border-gray-300">
                  {tbl.headers.map((header, hi) => (
                    <th
                      key={hi}
                      className={`px-3 py-2 font-bold border-r border-gray-200 last:border-r-0 ${
                        hi === 0 ? 'text-left' : 'text-center'
                      }`}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tbl.rows.map((row, ri) => {
                  const isHighlighted =
                    Boolean(tbl.highlightLastRow) && ri === tbl.rows.length - 1;
                  return (
                    <tr
                      key={ri}
                      className={`border-b border-gray-200 last:border-b-0 ${
                        isHighlighted
                          ? 'bg-blue-50 font-bold'
                          : ri % 2 === 1
                            ? 'bg-gray-50/70'
                            : 'bg-white'
                      }`}
                    >
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className={`px-3 py-2 border-r border-gray-200 last:border-r-0 ${
                            ci === 0 ? 'text-left font-semibold' : 'text-center font-timer'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}

function getSliceLabelColor(hexColor: string): string {
  const match = /^#([0-9a-f]{6})$/i.exec(hexColor.trim());
  if (!match) return '#ffffff';
  const hex = match[1];
  const r = parseInt(hex.slice(0, 2), 16) / 255;
  const g = parseInt(hex.slice(2, 4), 16) / 255;
  const b = parseInt(hex.slice(4, 6), 16) / 255;
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.56 ? '#111827' : '#ffffff';
}

function PieChartRenderer({ data }: { data: WritingPieChartData }) {
  const isMulti = data.charts.length > 1;
  return (
    <div className="space-y-3">
      {data.title && (
        <h4 className="text-sm font-bold text-gray-900 text-center">{data.title}</h4>
      )}
      <div
        className={`grid gap-4 ${
          data.charts.length >= 4
            ? 'grid-cols-2 sm:grid-cols-4'
            : isMulti
              ? 'grid-cols-1 sm:grid-cols-2'
              : 'grid-cols-1'
        }`}
      >
        {data.charts.map((chart, ci) => {
          const total =
            chart.slices.reduce((acc, s) => acc + Math.max(0, s.value), 0) || 1;
          let angleCursor = -Math.PI / 2;
          const cx = 100;
          const cy = 100;
          const r = 74;

          return (
            <div
              key={ci}
              className="flex flex-col items-center border border-gray-200 p-3 bg-white space-y-2"
            >
              <div className="text-xs font-bold text-gray-900 text-center">
                {chart.title}
              </div>
              {chart.subtitle && (
                <div className="text-[11px] text-gray-600 text-center">
                  {chart.subtitle}
                </div>
              )}
              <svg
                viewBox="0 0 200 200"
                className={`${isMulti ? 'w-32 h-32' : 'w-52 h-52'} block`}
                role="img"
                aria-label={chart.title}
              >
                {chart.slices.map((slice, si) => {
                  const fraction = Math.max(0, slice.value) / total;
                  const sweep = fraction * Math.PI * 2;
                  const startAngle = angleCursor;
                  const endAngle = angleCursor + sweep;
                  angleCursor = endAngle;
                  const color =
                    slice.color ||
                    DEFAULT_SERIES_COLORS[si % DEFAULT_SERIES_COLORS.length];

                  if (fraction >= 0.999) {
                    return (
                      <circle key={si} cx={cx} cy={cy} r={r} fill={color} />
                    );
                  }

                  const x1 = cx + r * Math.cos(startAngle);
                  const y1 = cy + r * Math.sin(startAngle);
                  const x2 = cx + r * Math.cos(endAngle);
                  const y2 = cy + r * Math.sin(endAngle);
                  const largeArc = sweep > Math.PI ? 1 : 0;
                  const midAngle = startAngle + sweep / 2;
                  const lx = cx + r * 0.62 * Math.cos(midAngle);
                  const ly = cy + r * 0.62 * Math.sin(midAngle);

                  return (
                    <g key={si}>
                      <path
                        d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`}
                        fill={color}
                        stroke="#ffffff"
                        strokeWidth={1.5}
                      />
                      {fraction >= 0.08 && (
                        <text
                          x={lx}
                          y={ly + 4}
                          textAnchor="middle"
                          fontSize={isMulti ? 11 : 12}
                          fontWeight={700}
                          fill={getSliceLabelColor(color)}
                        >
                          {slice.value}%
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
              <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-[10px] text-gray-800">
                {chart.slices.map((slice, si) => (
                  <span key={si} className="inline-flex items-center gap-1">
                    <span
                      className="w-2.5 h-2.5 inline-block shrink-0"
                      style={{
                        backgroundColor:
                          slice.color ||
                          DEFAULT_SERIES_COLORS[si % DEFAULT_SERIES_COLORS.length],
                      }}
                    />
                    <span>
                      {slice.label} ({slice.value}%)
                    </span>
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ProcessRenderer({ data }: { data: WritingProcessData }) {
  return (
    <div className="space-y-3">
      {(data.title || data.subtitle || data.durationNote) && (
        <div className="text-center space-y-0.5">
          {data.title && <h4 className="text-sm font-bold text-gray-900">{data.title}</h4>}
          {data.subtitle && <p className="text-[11px] text-gray-600">{data.subtitle}</p>}
          {data.durationNote && (
            <p className="text-[11px] font-semibold text-teal-800">
              Total duration: {data.durationNote}
            </p>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-stretch justify-center gap-2">
        {data.steps.map((step, idx) => (
          <React.Fragment key={step.stepNumber}>
            <div className="min-w-[125px] max-w-[175px] flex-1 border border-gray-300 bg-gray-50 p-2.5 text-center space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-teal-800">
                Stage {step.stepNumber}
              </div>
              <div className="text-xs font-bold text-gray-900 leading-snug">
                {step.label}
              </div>
              {step.detail && (
                <div className="text-[11px] text-gray-600 leading-snug">
                  {step.detail}
                </div>
              )}
            </div>
            {idx < data.steps.length - 1 && (
              <div className="flex items-center justify-center text-gray-500">
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {data.layout === 'cycle' && (
        <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-gray-700 border-t border-dashed border-gray-300 pt-2">
          <RefreshCw className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
          <span>Continuous cycle — returns to Stage 1</span>
        </div>
      )}
    </div>
  );
}

function MapRenderer({ data }: { data: WritingMapData }) {
  return (
    <div className="space-y-3">
      {data.title && (
        <h4 className="text-sm font-bold text-gray-900 text-center">{data.title}</h4>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {data.panels.map((panel, idx) => (
          <div key={idx} className="border border-gray-300 p-3 bg-gray-50 space-y-2">
            <div className="text-xs font-bold text-gray-900 uppercase tracking-wide border-b border-gray-200 pb-1">
              {panel.label}
            </div>
            {panel.imageUrl && (
              <img
                src={panel.imageUrl}
                alt={panel.caption || panel.label}
                className="max-w-full h-auto block border border-gray-200 bg-white"
              />
            )}
            {panel.landmarks && panel.landmarks.length > 0 && (
              <ul className="list-disc pl-4 text-xs text-gray-700 space-y-0.5">
                {panel.landmarks.map((lm, li) => (
                  <li key={li}>{lm}</li>
                ))}
              </ul>
            )}
            {panel.caption && (
              <p className="text-[11px] text-gray-600">{panel.caption}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function renderStructuredVisual(data: WritingVisualData): React.ReactNode {
  switch (data.kind) {
    case 'bar_chart':
      return <BarChartRenderer data={data} />;
    case 'line_graph':
      return <LineGraphRenderer data={data} />;
    case 'table':
      return <TableRenderer data={data} />;
    case 'pie_chart':
      return <PieChartRenderer data={data} />;
    case 'process':
      return <ProcessRenderer data={data} />;
    case 'map':
      return <MapRenderer data={data} />;
    case 'mixed':
      return <MixedRenderer data={data} />;
  }
}

function MixedRenderer({ data }: { data: WritingMixedData }) {
  return (
    <div className="space-y-5">
      {data.title && (
        <h4 className="text-sm font-bold text-gray-900 text-center">{data.title}</h4>
      )}
      {data.items.map((item, idx) => (
        <div key={idx} className="border-t border-gray-200 first:border-t-0 pt-4 first:pt-0">
          {renderStructuredVisual(item)}
        </div>
      ))}
    </div>
  );
}

interface WritingVisualStimulusProps {
  task: WritingTask;
  expanded?: boolean;
}

export function WritingVisualStimulus({
  task,
  expanded = false,
}: WritingVisualStimulusProps) {
  const imageUrl = getWritingTaskImageUrl(task);
  const preferImage =
    Boolean(imageUrl) &&
    (!task.visualData ||
      task.visualData.kind === 'process' ||
      task.visualData.kind === 'map' ||
      task.visualType === 'image');

  if (preferImage && imageUrl) {
    return (
      <div className="flex justify-center bg-white">
        <img
          src={imageUrl}
          alt={
            task.visualStimulusCaption ||
            `Writing Task ${task.taskNumber} chart or diagram`
          }
          className={`max-w-full h-auto block border border-gray-200 ${
            expanded ? 'max-h-[78vh] w-auto object-contain' : ''
          }`}
        />
      </div>
    );
  }

  if (task.visualData) {
    return (
      <div className={expanded ? 'w-full p-2' : 'w-full'}>
        {renderStructuredVisual(task.visualData)}
      </div>
    );
  }

  return null;
}
