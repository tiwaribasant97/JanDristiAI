import { AlertTriangle, CheckCircle2, Clock, FileStack } from 'lucide-react';
import { Complaint } from '../types/complaint';

interface KpiStripProps {
  records: Complaint[];
}

export function KpiStrip({ records }: KpiStripProps) {
  const total = records.length;
  const pendingCount = records.filter(
    (x) => x.status === 'Pending' || x.status === 'Assigned'
  ).length;
  const resolvedCount = records.filter((x) => x.status === 'Resolved').length;
  const escalatedCount = records.filter((x) => x.status === 'Escalated').length;
  const resolutionRate = total > 0 ? Math.round((resolvedCount / total) * 100) : 0;

  const cards = [
    {
      label: 'Total complaints',
      value: total,
      footnote: 'All records in workspace',
      icon: FileStack,
      iconBg: 'bg-[#EDF2FF]',
      iconColor: 'text-[#3568E8]',
    },
    {
      label: 'Pending',
      value: pendingCount,
      footnote: 'Awaiting resolution',
      icon: Clock,
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-600',
    },
    {
      label: 'Resolved',
      value: resolvedCount,
      footnote: (
        <>
          <span className="font-semibold text-emerald-700 tabular-nums">{resolutionRate}%</span>{' '}
          resolution rate
        </>
      ),
      icon: CheckCircle2,
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
    },
    {
      label: 'Escalated',
      value: escalatedCount,
      footnote: 'Require priority attention',
      icon: AlertTriangle,
      iconBg: 'bg-rose-50',
      iconColor: 'text-rose-600',
    },
  ];

  return (
    <section
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      aria-label="Key grievance metrics"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-slate-500">{card.label}</span>
              <span
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${card.iconBg} ${card.iconColor}`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <div className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#17233E] tabular-nums">
              {card.value}
            </div>
            <p className="mt-1 text-xs text-slate-500">{card.footnote}</p>
          </div>
        );
      })}
    </section>
  );
}
