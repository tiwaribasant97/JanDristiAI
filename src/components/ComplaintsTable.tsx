import { ArrowRight, Edit3, Search } from 'lucide-react';
import { formatDisplayDate } from '../data/seedComplaints';
import {
  Complaint,
  ComplaintPriority,
  ComplaintStatus,
  DEPARTMENTS,
  PRIORITIES,
  STATUSES,
} from '../types/complaint';

interface ComplaintsTableProps {
  records: Complaint[];
  title: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  priorityFilter: string;
  onPriorityFilterChange: (value: string) => void;
  departmentFilter?: string;
  onDepartmentFilterChange?: (value: string) => void;
  onEdit: (complaint: Complaint) => void;
  onNextStatus: (id: string) => void;
  onInspect: (complaint: Complaint) => void;
  onRegisterNew: () => void;
}

const STATUS_STYLES: Record<ComplaintStatus, string> = {
  Pending: 'bg-amber-50 text-amber-800 border-amber-200',
  Assigned: 'bg-[#EDF2FF] text-[#2B54C7] border-blue-200',
  Resolved: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Escalated: 'bg-rose-50 text-rose-800 border-rose-200',
};

const PRIORITY_STYLES: Record<ComplaintPriority, string> = {
  High: 'text-rose-700',
  Medium: 'text-amber-700',
  Low: 'text-emerald-700',
};

export function ComplaintsTable({
  records,
  title,
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  departmentFilter = '',
  onDepartmentFilterChange,
  onEdit,
  onNextStatus,
  onInspect,
  onRegisterNew,
}: ComplaintsTableProps) {
  const q = searchQuery.trim().toLowerCase();

  const filtered = records
    .filter((x) => {
      const matchesQuery =
        !q ||
        [x.id, x.subject, x.citizen, x.department, x.officer, x.region]
          .join(' ')
          .toLowerCase()
          .includes(q);
      const matchesStatus = !statusFilter || x.status === statusFilter;
      const matchesPriority = !priorityFilter || x.priority === priorityFilter;
      const matchesDept = !departmentFilter || x.department === departmentFilter;
      return matchesQuery && matchesStatus && matchesPriority && matchesDept;
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const hasFilters = Boolean(q || statusFilter || priorityFilter || departmentFilter);

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4">
        <h2 className="font-display text-sm font-bold text-[#17233E]">{title}</h2>
        <span className="text-xs font-medium text-slate-500 tabular-nums">
          {filtered.length} {filtered.length === 1 ? 'record' : 'records'}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 border-b border-slate-200 px-5 py-3.5">
        <div className="relative min-w-[210px] flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search ID, subject, citizen, officer or department..."
            aria-label="Search complaints"
            className="h-10 w-full rounded-lg border border-slate-200 bg-white pr-3 pl-9 text-sm text-[#17233E] placeholder:text-slate-400 focus:border-[#3568E8] focus:outline-none"
          />
        </div>

        {onDepartmentFilterChange && (
          <select
            value={departmentFilter}
            onChange={(e) => onDepartmentFilterChange(e.target.value)}
            aria-label="Filter by department"
            className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#17233E] focus:border-[#3568E8] focus:outline-none"
          >
            <option value="">All departments</option>
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        )}

        <select
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value)}
          aria-label="Filter by status"
          className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#17233E] focus:border-[#3568E8] focus:outline-none"
        >
          <option value="">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select
          value={priorityFilter}
          onChange={(e) => onPriorityFilterChange(e.target.value)}
          aria-label="Filter by priority"
          className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#17233E] focus:border-[#3568E8] focus:outline-none"
        >
          <option value="">All priorities</option>
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>

        {hasFilters && (
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onStatusFilterChange('');
              onPriorityFilterChange('');
              onDepartmentFilterChange?.('');
            }}
            className="h-10 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-600 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            Clear
          </button>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              <th className="px-5 py-3">Complaint</th>
              <th className="px-5 py-3">Department</th>
              <th className="px-5 py-3">Priority</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Submitted</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filtered.length > 0 ? (
              filtered.map((item) => (
                <tr
                  key={item.id}
                  className="transition-colors hover:bg-slate-50/70"
                >
                  <td className="px-5 py-3.5 align-top">
                    <button
                      type="button"
                      onClick={() => onInspect(item)}
                      className="group text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3568E8]"
                    >
                      <span className="font-mono text-xs font-semibold text-[#3568E8] group-hover:underline">
                        {item.id}
                      </span>
                      <span className="mt-0.5 block max-w-[340px] truncate font-medium text-[#17233E]">
                        {item.subject}
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-500">
                        {item.citizen} · {item.region}
                      </span>
                    </button>
                  </td>
                  <td className="px-5 py-3.5 align-top whitespace-nowrap">
                    <span className="font-medium text-[#17233E]">{item.department}</span>
                    <span className="mt-0.5 block text-xs text-slate-500">
                      {item.officer || 'Unassigned'}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 align-top whitespace-nowrap">
                    <span className={`text-xs font-bold ${PRIORITY_STYLES[item.priority]}`}>
                      {item.priority}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 align-top whitespace-nowrap">
                    <span
                      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold ${STATUS_STYLES[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 align-top text-xs text-slate-600 tabular-nums whitespace-nowrap">
                    {formatDisplayDate(item.date)}
                  </td>
                  <td className="px-5 py-3.5 align-top text-right whitespace-nowrap">
                    <div className="inline-flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => onEdit(item)}
                        className="inline-flex h-8 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
                      >
                        <Edit3 className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => onNextStatus(item.id)}
                        className="inline-flex h-8 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
                      >
                        Next status
                        <ArrowRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center">
                  <p className="text-sm font-medium text-slate-600">
                    No complaints match your filters.
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Try adjusting your search or register a new grievance record.
                  </p>
                  <button
                    type="button"
                    onClick={onRegisterNew}
                    className="mt-4 inline-flex h-9 items-center rounded-lg bg-[#3568E8] px-4 text-xs font-semibold text-white hover:bg-[#2955C8]"
                  >
                    Register complaint
                  </button>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t border-slate-200 px-5 py-3 text-xs text-slate-500">
        Changes are saved in this browser on this device. Demo data is illustrative.
      </div>
    </section>
  );
}
