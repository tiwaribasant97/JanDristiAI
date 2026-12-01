import { Complaint, DEPARTMENTS } from '../types/complaint';

interface DepartmentPerformanceProps {
  records: Complaint[];
  onSelectDepartment?: (department: string) => void;
  limit?: number;
}

export function DepartmentPerformance({
  records,
  onSelectDepartment,
  limit = 5,
}: DepartmentPerformanceProps) {
  const counts = DEPARTMENTS.map((dept) => {
    const deptRecords = records.filter((x) => x.department === dept);
    const resolved = deptRecords.filter((x) => x.status === 'Resolved').length;
    return {
      department: dept,
      count: deptRecords.length,
      resolved,
    };
  })
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);

  const maxCount = Math.max(1, ...counts.map((c) => c.count));

  return (
    <section className="flex flex-col rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4">
        <h2 className="font-display text-sm font-bold text-[#17233E]">
          Department performance
        </h2>
        <span className="text-xs font-medium text-slate-500">By volume</span>
      </div>

      <div className="flex flex-1 flex-col justify-center gap-4 p-5">
        {counts.map((item) => {
          const pct = Math.round((item.count / maxCount) * 100);
          return (
            <button
              key={item.department}
              type="button"
              onClick={() => onSelectDepartment?.(item.department)}
              className="group w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3568E8]"
            >
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-semibold text-[#17233E] group-hover:text-[#3568E8] transition-colors">
                  {item.department}
                </span>
                <span className="text-slate-500 tabular-nums">
                  {item.count} {item.count === 1 ? 'complaint' : 'complaints'}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-[#3568E8] transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
