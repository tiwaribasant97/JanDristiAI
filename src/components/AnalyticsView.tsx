import { Complaint, PRIORITIES, STATUSES } from '../types/complaint';
import { ActivityChart } from './ActivityChart';

interface AnalyticsViewProps {
  records: Complaint[];
}

export function AnalyticsView({ records }: AnalyticsViewProps) {
  const total = records.length;

  const statusBreakdown = STATUSES.map((status) => {
    const count = records.filter((x) => x.status === status).length;
    const pct = total > 0 ? Math.round((count / total) * 100) : 0;
    const barColor =
      status === 'Resolved'
        ? 'bg-[#20B99C]'
        : status === 'Escalated'
          ? 'bg-rose-500'
          : status === 'Assigned'
            ? 'bg-[#3568E8]'
            : 'bg-amber-500';
    return { status, count, pct, barColor };
  });

  const priorityBreakdown = PRIORITIES.map((priority) => {
    const count = records.filter((x) => x.priority === priority).length;
    const pct = total > 0 ? Math.round((count / total) * 100) : 0;
    const barColor =
      priority === 'High'
        ? 'bg-rose-500'
        : priority === 'Medium'
          ? 'bg-amber-500'
          : 'bg-emerald-500';
    return { priority, count, pct, barColor };
  });

  const regionCountsMap = new Map<string, { total: number; resolved: number; escalated: number }>();
  for (const r of records) {
    const entry = regionCountsMap.get(r.region) || { total: 0, resolved: 0, escalated: 0 };
    entry.total += 1;
    if (r.status === 'Resolved') entry.resolved += 1;
    if (r.status === 'Escalated') entry.escalated += 1;
    regionCountsMap.set(r.region, entry);
  }

  const topRegions = Array.from(regionCountsMap.entries())
    .map(([region, stats]) => ({ region, ...stats }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 6);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ActivityChart
            records={records}
            daysWindow={7}
            title="7-day grievance trend"
            subtitle="Registered vs Resolved"
          />
        </div>

        <section className="flex flex-col rounded-xl border border-slate-200 bg-white lg:col-span-5">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <h2 className="font-display text-sm font-bold text-[#17233E]">
              Status &amp; priority mix
            </h2>
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              {total} total
            </span>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-6 p-5 sm:grid-cols-2">
            <div>
              <p className="mb-3 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                By status
              </p>
              <div className="space-y-3">
                {statusBreakdown.map((item) => (
                  <div key={item.status}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="font-medium text-[#17233E]">{item.status}</span>
                      <span className="font-mono text-slate-500 tabular-nums">
                        {item.count} ({item.pct}%)
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${item.barColor}`}
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                By priority
              </p>
              <div className="space-y-3">
                {priorityBreakdown.map((item) => (
                  <div key={item.priority}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="font-medium text-[#17233E]">{item.priority}</span>
                      <span className="font-mono text-slate-500 tabular-nums">
                        {item.count} ({item.pct}%)
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${item.barColor}`}
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="font-display text-sm font-bold text-[#17233E]">
            Regional distribution
          </h2>
          <span className="text-xs font-medium text-slate-500">Top districts by volume</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                <th className="px-5 py-3">District / Region</th>
                <th className="px-5 py-3 text-right">Total complaints</th>
                <th className="px-5 py-3 text-right">Resolved</th>
                <th className="px-5 py-3 text-right">Escalated</th>
                <th className="px-5 py-3 text-right">Resolution rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {topRegions.length > 0 ? (
                topRegions.map((row) => {
                  const rate = row.total > 0 ? Math.round((row.resolved / row.total) * 100) : 0;
                  return (
                    <tr key={row.region} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3.5 font-semibold text-[#17233E]">
                        {row.region}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono text-xs font-semibold text-[#17233E] tabular-nums">
                        {row.total}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono text-xs text-emerald-700 tabular-nums">
                        {row.resolved}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono text-xs text-rose-700 tabular-nums">
                        {row.escalated}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono text-xs font-semibold text-[#17233E] tabular-nums">
                        {rate}%
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-xs text-slate-500">
                    No regional grievance records available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
