import { ArrowRight, Edit3, X } from 'lucide-react';
import { formatDisplayDate } from '../data/seedComplaints';
import { Complaint } from '../types/complaint';

interface ComplaintDetailModalProps {
  complaint: Complaint | null;
  onClose: () => void;
  onEdit: (complaint: Complaint) => void;
  onNextStatus: (id: string) => void;
}

export function ComplaintDetailModal({
  complaint,
  onClose,
  onEdit,
  onNextStatus,
}: ComplaintDetailModalProps) {
  if (!complaint) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
          <div>
            <span className="font-mono text-xs font-semibold text-[#3568E8]">
              {complaint.id}
            </span>
            <h2
              id="detail-modal-title"
              className="mt-1 font-display text-lg font-bold text-[#17233E]"
            >
              {complaint.subject}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-[#17233E]"
            aria-label="Close complaint details"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 px-6 py-5 text-sm">
          <div className="grid grid-cols-2 gap-4 rounded-lg border border-slate-200 bg-slate-50/70 p-4">
            <div>
              <p className="text-xs font-medium text-slate-500">Citizen</p>
              <p className="mt-0.5 font-semibold text-[#17233E]">{complaint.citizen}</p>
              {complaint.contact && (
                <p className="mt-0.5 font-mono text-xs text-slate-500">{complaint.contact}</p>
              )}
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Region / District</p>
              <p className="mt-0.5 font-semibold text-[#17233E]">{complaint.region}</p>
              <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                Submitted {formatDisplayDate(complaint.date)}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Department</p>
              <p className="mt-0.5 font-semibold text-[#17233E]">{complaint.department}</p>
              <p className="mt-0.5 text-xs text-slate-500">
                Officer: {complaint.officer || 'Unassigned'}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Status &amp; Priority</p>
              <p className="mt-0.5 font-semibold text-[#17233E]">
                {complaint.status} · {complaint.priority} priority
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500">Grievance description</p>
            <p className="mt-1.5 leading-relaxed text-slate-700">
              {complaint.description || 'No additional description provided.'}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-slate-200 px-6 py-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onEdit(complaint);
            }}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Edit3 className="h-4 w-4 text-slate-400" aria-hidden="true" />
            Edit
          </button>
          <button
            type="button"
            onClick={() => onNextStatus(complaint.id)}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#3568E8] px-4 text-sm font-semibold text-white hover:bg-[#2955C8]"
          >
            Advance status
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
