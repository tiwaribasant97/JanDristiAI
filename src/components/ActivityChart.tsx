import { useMemo, useState } from 'react';
import { Complaint } from '../types/complaint';

interface ActivityChartProps {
  records: Complaint[];
  daysWindow?: number;
  title?: string;
  subtitle?: string;
}

interface DayPoint {
  iso: string;
  label: string;
  fullDate: string;
  registered: number;
  resolved: number;
}

export function ActivityChart({
  records,
  daysWindow = 7,
  title = 'Complaint activity',
  subtitle = 'Last 7 days',
}: ActivityChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const days = useMemo<DayPoint[]>(() => {
    const result: DayPoint[] = [];
    for (let i = daysWindow - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const iso = `${year}-${month}-${day}`;
      result.push({
        iso,
        label: d.toLocaleDateString(undefined, { weekday: 'short' }),
        fullDate: d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        registered: records.filter((x) => x.date === iso).length,
        resolved: records.filter((x) => x.date === iso && x.status === 'Resolved').length,
      });
    }
    return result;
  }, [records, daysWindow]);

  const maxVal = Math.max(4, ...days.map((d) => d.registered));
  const width = 620;
  const height = 215;
  const padLeft = 36;
  const padRight = 24;
  const padTop = 24;
  const padBottom = 36;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const getX = (idx: number) =>
    days.length > 1 ? padLeft + (idx / (days.length - 1)) * plotW : padLeft + plotW / 2;
  const getY = (val: number) => padTop + plotH - (val / maxVal) * plotH;

  const registeredPoints = days.map((d, i) => `${getX(i)},${getY(d.registered)}`).join(' ');
  const resolvedPoints = days.map((d, i) => `${getX(i)},${getY(d.resolved)}`).join(' ');

  const areaPath =
    days.length > 0
      ? `M ${getX(0)},${padTop + plotH} ` +
        days.map((d, i) => `L ${getX(i)},${getY(d.registered)}`).join(' ') +
        ` L ${getX(days.length - 1)},${padTop + plotH} Z`
      : '';

  const yTicks = [0, Math.round(maxVal / 2), maxVal];
  const activePoint = hoveredIdx !== null ? days[hoveredIdx] : null;

  return (
    <section className="flex flex-col rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4">
        <div>
          <h2 className="font-display text-sm font-bold text-[#17233E]">{title}</h2>
        </div>
        <span className="text-xs font-medium text-slate-500">{subtitle}</span>
      </div>

      <div className="relative px-5 pt-4 pb-2">
        {activePoint && (
          <div className="pointer-events-none absolute top-3 right-6 z-10 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-sm">
            <p className="font-semibold text-[#17233E]">{activePoint.fullDate}</p>
            <div className="mt-1 flex items-center gap-3 tabular-nums">
              <span className="text-[#3568E8] font-medium">
                Registered: {activePoint.registered}
              </span>
              <span className="text-[#15966B] font-medium">
                Resolved: {activePoint.resolved}
              </span>
            </div>
          </div>
        )}

        <svg
          className="h-[215px] w-full select-none"
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Complaint activity line chart over recent days"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <defs>
            <linearGradient id="nivaranRegisteredGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3568E8" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#3568E8" stopOpacity="0" />
            </linearGradient>
          </defs>

          {yTicks.map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#EDF1F7"
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill="#8994A9"
                  fontSize="11"
                  className="tabular-nums"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {areaPath && <path d={areaPath} fill="url(#nivaranRegisteredGrad)" />}

          <polyline
            points={registeredPoints}
            fill="none"
            stroke="#3568E8"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <polyline
            points={resolvedPoints}
            fill="none"
            stroke="#20B99C"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {hoveredIdx !== null && (
            <line
              x1={getX(hoveredIdx)}
              y1={padTop}
              x2={getX(hoveredIdx)}
              y2={padTop + plotH}
              stroke="#CBD5E1"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
          )}

          {days.map((d, i) => {
            const cx = getX(i);
            const isHovered = hoveredIdx === i;
            return (
              <g key={d.iso}>
                <circle
                  cx={cx}
                  cy={getY(d.registered)}
                  r={isHovered ? 5 : 3.2}
                  fill="#3568E8"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                <circle
                  cx={cx}
                  cy={getY(d.resolved)}
                  r={isHovered ? 5 : 3.2}
                  fill="#20B99C"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                <text
                  x={cx}
                  y={height - 10}
                  textAnchor="middle"
                  fill={isHovered ? '#17233E' : '#8994A9'}
                  fontWeight={isHovered ? '600' : '400'}
                  fontSize="11"
                >
                  {d.label}
                </text>
                <rect
                  x={cx - plotW / (days.length * 2)}
                  y={padTop}
                  width={plotW / days.length}
                  height={plotH + 24}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(i)}
                />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex items-center gap-5 px-5 pb-4 text-xs text-slate-500">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#3568E8]" aria-hidden="true" />
          Registered
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#20B99C]" aria-hidden="true" />
          Resolved
        </span>
      </div>
    </section>
  );
}
