import { useEffect, useState, type FormEvent } from 'react';
import { Trash2, X } from 'lucide-react';
import {
  Complaint,
  ComplaintFormValues,
  ComplaintPriority,
  ComplaintStatus,
  DEPARTMENTS,
  DISTRICTS,
  PRIORITIES,
  STATUSES,
} from '../types/complaint';

interface ComplaintModalProps {
  open: boolean;
  editingComplaint: Complaint | null;
  defaultRegion: string;
  duplicateWarning: string | null;
  onClearWarning: () => void;
  onClose: () => void;
  onSave: (values: ComplaintFormValues) => void;
  onDelete?: (complaint: Complaint) => void;
}

export function ComplaintModal({
  open,
  editingComplaint,
  defaultRegion,
  duplicateWarning,
  onClearWarning,
  onClose,
  onSave,
  onDelete,
}: ComplaintModalProps) {
  const [subject, setSubject] = useState('');
  const [citizen, setCitizen] = useState('');
  const [contact, setContact] = useState('');
  const [department, setDepartment] = useState<string>(DEPARTMENTS[0]);
  const [region, setRegion] = useState<string>('Bhopal');
  const [priority, setPriority] = useState<ComplaintPriority>('Medium');
  const [officer, setOfficer] = useState('');
  const [status, setStatus] = useState<ComplaintStatus>('Pending');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (!open) return;
    if (editingComplaint) {
      setSubject(editingComplaint.subject);
      setCitizen(editingComplaint.citizen);
      setContact(editingComplaint.contact);
      setDepartment(editingComplaint.department);
      setRegion(editingComplaint.region);
      setPriority(editingComplaint.priority);
      setOfficer(editingComplaint.officer);
      setStatus(editingComplaint.status);
      setDescription(editingComplaint.description);
    } else {
      setSubject('');
      setCitizen('');
      setContact('');
      setDepartment(DEPARTMENTS[0]);
      setRegion(defaultRegion !== 'All regions' ? defaultRegion : 'Bhopal');
      setPriority('Medium');
      setOfficer('');
      setStatus('Pending');
      setDescription('');
    }
    onClearWarning();
  }, [open, editingComplaint, defaultRegion, onClearWarning]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave({
      id: editingComplaint?.id,
      subject: subject.trim(),
      citizen: citizen.trim(),
      contact: contact.trim(),
      department,
      region,
      priority,
      officer: officer.trim(),
      status,
      description: description.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="complaint-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2
              id="complaint-modal-title"
              className="font-display text-base font-bold text-[#17233E]"
            >
              {editingComplaint ? 'Update complaint' : 'Register complaint'}
            </h2>
            {editingComplaint && (
              <p className="mt-0.5 font-mono text-xs font-semibold text-[#3568E8]">
                {editingComplaint.id}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-[#17233E]"
            aria-label="Close dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-4 px-6 py-5 sm:grid-cols-2">
            {duplicateWarning && (
              <div
                role="alert"
                className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800 sm:col-span-2"
              >
                {duplicateWarning}
              </div>
            )}

            <div className="sm:col-span-2">
              <label
                htmlFor="complaint-subject"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Complaint subject *
              </label>
              <input
                id="complaint-subject"
                type="text"
                required
                maxLength={120}
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (duplicateWarning) onClearWarning();
                }}
                placeholder="Briefly describe the issue"
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#17233E] focus:border-[#3568E8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="complaint-citizen"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Citizen name *
              </label>
              <input
                id="complaint-citizen"
                type="text"
                required
                maxLength={80}
                value={citizen}
                onChange={(e) => setCitizen(e.target.value)}
                placeholder="Full name"
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#17233E] focus:border-[#3568E8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="complaint-contact"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Contact / reference
              </label>
              <input
                id="complaint-contact"
                type="text"
                maxLength={80}
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Phone or reference"
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#17233E] focus:border-[#3568E8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="complaint-department"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Department *
              </label>
              <select
                id="complaint-department"
                required
                value={department}
                onChange={(e) => {
                  setDepartment(e.target.value);
                  if (duplicateWarning) onClearWarning();
                }}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#17233E] focus:border-[#3568E8] focus:outline-none"
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="complaint-region"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Region / District *
              </label>
              <select
                id="complaint-region"
                required
                value={region}
                onChange={(e) => {
                  setRegion(e.target.value);
                  if (duplicateWarning) onClearWarning();
                }}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#17233E] focus:border-[#3568E8] focus:outline-none"
              >
                {DISTRICTS.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="complaint-priority"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Priority
              </label>
              <select
                id="complaint-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as ComplaintPriority)}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#17233E] focus:border-[#3568E8] focus:outline-none"
              >
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="complaint-officer"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Assigned officer
              </label>
              <input
                id="complaint-officer"
                type="text"
                maxLength={80}
                value={officer}
                onChange={(e) => setOfficer(e.target.value)}
                placeholder="Officer name (optional)"
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#17233E] focus:border-[#3568E8] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="complaint-status"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Status
              </label>
              <select
                id="complaint-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as ComplaintStatus)}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#17233E] focus:border-[#3568E8] focus:outline-none"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="complaint-description"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Description
              </label>
              <textarea
                id="complaint-description"
                maxLength={1000}
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Details, location, and any relevant information"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#17233E] focus:border-[#3568E8] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-6 py-4">
            <div>
              {editingComplaint && onDelete && (
                <button
                  type="button"
                  onClick={() => onDelete(editingComplaint)}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Delete
                </button>
              )}
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="h-10 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-10 rounded-lg bg-[#3568E8] px-4 text-sm font-semibold text-white hover:bg-[#2955C8]"
              >
                Save complaint
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
