import { Complaint, DEPARTMENTS } from '../types/complaint';

interface DepartmentsViewProps {
  records: Complaint[];
  selectedDepartment: string;
  onSelectDepartment: (dept: string) => void;
}

export function DepartmentsView({
  records,
  selectedDepartment,
  onSelectDepartment,
}: DepartmentsViewProps) {
  const summaries = DEPARTMENTS.map((dept) => {
    const items = records.filter((x) => x.department === dept);
    const total = items.length;
    const pending = items.filter((x) => x.status === 'Pending' || x.status === 'Assigned').length;
    const resolved = items.filter((x) => x.status === 'Resolved').length;
    const escalated = items.filter((x) => x.status === 'Escalated').length;
    const rate = total > 0 ? Math.round((resolved / total) * 100) : 0;
    return {
      department: dept,
      total,
      pending,
      resolved,
      escalated,
      rate,
    };
  });

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
        <div>
          <h2 className="font-display text-sm font-bold text-[#17233E]">
            Department workload &amp; resolution matrix
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Select a department row to filter complaints below.
          </p>
        </div>
        {selectedDepartment && (
          <button
            type="button"
            onClick={() => onSelectDepartment('')}
            className="h-8 rounded-md border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            Show all departments
          </button>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              <th className="px-5 py-3">Department</th>
              <th className="px-5 py-3 text-right">Total</th>
              <th className="px-5 py-3 text-right">Pending / Assigned</th>
              <th className="px-5 py-3 text-right">Resolved</th>
              <th className="px-5 py-3 text-right">Escalated</th>
              <th className="px-5 py-3 text-right">Resolution rate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {summaries.map((row) => {
              const isSelected = selectedDepartment === row.department;
              return (
                <tr
                  key={row.department}
                  onClick={() =>
                    onSelectDepartment(isSelected ? '' : row.department)
                  }
                  className={`cursor-pointer transition-colors ${
                    isSelected ? 'bg-[#EDF2FF]/60' : 'hover:bg-slate-50/70'
                  }`}
                >
                  <td className="px-5 py-3.5 font-semibold text-[#17233E]">
                    {row.department}
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono text-xs font-semibold text-[#17233E] tabular-nums">
                    {row.total}
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono text-xs text-amber-700 tabular-nums">
                    {row.pending}
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono text-xs text-emerald-700 tabular-nums">
                    {row.resolved}
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono text-xs text-rose-700 tabular-nums">
                    {row.escalated}
                  </td>
                  <td className="px-5 py-3.5 text-right tabular-nums">
                    <div className="inline-flex items-center gap-2.5">
                      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-[#20B99C]"
                          style={{ width: `${row.rate}%` }}
                        />
                      </div>
                      <span className="w-9 font-mono text-xs font-semibold text-[#17233E]">
                        {row.rate}%
                      </span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
