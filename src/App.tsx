import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Plus, Share2 } from 'lucide-react';
import { ActivityChart } from './components/ActivityChart';
import { AnalyticsView } from './components/AnalyticsView';
import { ComplaintDetailModal } from './components/ComplaintDetailModal';
import { ComplaintModal } from './components/ComplaintModal';
import { ComplaintsTable } from './components/ComplaintsTable';
import { ConfirmModal } from './components/ConfirmModal';
import { DepartmentPerformance } from './components/DepartmentPerformance';
import { DepartmentsView } from './components/DepartmentsView';
import { KpiStrip } from './components/KpiStrip';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import {
  downloadComplaintsJson,
  downloadRegionShareHtml,
  findDuplicateComplaint,
  generateComplaintId,
  generateSeedComplaints,
  getTodayIsoDate,
  loadComplaints,
  saveComplaints,
} from './data/seedComplaints';
import {
  Complaint,
  ComplaintFormValues,
  ComplaintStatus,
  DISTRICTS,
  ViewMode,
} from './types/complaint';

const VIEW_HEADERS: Record<ViewMode, { title: string; subtitle: string; tableTitle: string }> = {
  overview: {
    title: 'Good morning, Administrator',
    subtitle: 'Here is what is happening with public grievances today.',
    tableTitle: 'Recent complaints',
  },
  complaints: {
    title: 'Complaint management',
    subtitle: 'Search, assign, update, and resolve public complaints.',
    tableTitle: 'All complaints',
  },
  departments: {
    title: 'Department overview',
    subtitle: 'Monitor complaint volume and resolution across departments.',
    tableTitle: 'Department complaints',
  },
  analytics: {
    title: 'Grievance analytics',
    subtitle: 'Explore complaint activity and resolution performance.',
    tableTitle: 'Recent complaints',
  },
};

export default function App() {
  const [records, setRecords] = useState<Complaint[]>(() => loadComplaints());
  const [activeView, setActiveView] = useState<ViewMode>('overview');
  const [selectedRegion, setSelectedRegion] = useState<string>('All regions');

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingComplaint, setEditingComplaint] = useState<Complaint | null>(null);
  const [inspectingComplaintId, setInspectingComplaintId] = useState<string | null>(null);
  const [duplicateWarning, setDuplicateWarning] = useState<string | null>(null);

  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<Complaint | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  useEffect(() => {
    saveComplaints(records);
  }, [records]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const regionRecords = useMemo(() => {
    if (selectedRegion === 'All regions') return records;
    return records.filter((r) => r.region === selectedRegion);
  }, [records, selectedRegion]);

  const inspectingComplaint = useMemo(
    () => records.find((r) => r.id === inspectingComplaintId) ?? null,
    [records, inspectingComplaintId]
  );

  const handleSelectView = (view: ViewMode) => {
    setActiveView(view);
    if (view === 'departments') {
      setStatusFilter('');
      setPriorityFilter('');
    }
    if (view !== 'departments' && view !== 'complaints') {
      setDepartmentFilter('');
    }
  };

  const handleOpenCreate = () => {
    setEditingComplaint(null);
    setDuplicateWarning(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (complaint: Complaint) => {
    setEditingComplaint(complaint);
    setDuplicateWarning(null);
    setModalOpen(true);
  };

  const handleClearWarning = useCallback(() => {
    setDuplicateWarning(null);
  }, []);

  const handleSaveComplaint = (values: ComplaintFormValues) => {
    const duplicate = findDuplicateComplaint(
      {
        id: values.id,
        subject: values.subject,
        region: values.region,
        department: values.department,
      },
      records
    );

    if (duplicate) {
      const msg = `Possible repeat complaint: ${duplicate.id} already exists in ${values.region}.`;
      setDuplicateWarning(msg);
      showToast(msg);
      return;
    }

    if (values.id) {
      setRecords((prev) =>
        prev.map((item) =>
          item.id === values.id
            ? {
                ...item,
                subject: values.subject,
                citizen: values.citizen,
                contact: values.contact,
                department: values.department,
                region: values.region,
                priority: values.priority,
                officer: values.officer,
                status: values.status,
                description: values.description,
              }
            : item
        )
      );
      showToast('Complaint updated');
    } else {
      const created: Complaint = {
        id: generateComplaintId(),
        subject: values.subject,
        citizen: values.citizen,
        contact: values.contact,
        department: values.department,
        region: values.region,
        priority: values.priority,
        officer: values.officer,
        status: values.status,
        description: values.description,
        date: getTodayIsoDate(),
      };
      setRecords((prev) => [created, ...prev]);
      showToast('Complaint registered');
    }

    setModalOpen(false);
    setEditingComplaint(null);
    setDuplicateWarning(null);
  };

  const handleNextStatus = (id: string) => {
    const cycle: ComplaintStatus[] = ['Pending', 'Assigned', 'Resolved'];
    let updatedStatus: ComplaintStatus = 'Pending';

    setRecords((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const next =
          item.status === 'Escalated'
            ? 'Assigned'
            : cycle[(cycle.indexOf(item.status) + 1) % cycle.length];
        updatedStatus = next;
        return {
          ...item,
          status: next,
          officer: next === 'Assigned' && !item.officer ? 'Officer pending' : item.officer,
        };
      })
    );

    showToast(`${id} status: ${updatedStatus}`);
  };

  const handleConfirmDelete = () => {
    if (!pendingDelete) return;
    const deletedId = pendingDelete.id;
    setRecords((prev) => prev.filter((item) => item.id !== deletedId));
    setPendingDelete(null);
    setModalOpen(false);
    setEditingComplaint(null);
    if (inspectingComplaintId === deletedId) {
      setInspectingComplaintId(null);
    }
    showToast(`${deletedId} deleted`);
  };

  const handleExportData = () => {
    downloadComplaintsJson(regionRecords, selectedRegion);
    showToast('Complaint data exported');
  };

  const handleShareRegion = () => {
    if (selectedRegion === 'All regions') {
      showToast('Choose a specific region first.');
      return;
    }
    if (regionRecords.length === 0) {
      showToast(`No records found for ${selectedRegion}.`);
      return;
    }
    downloadRegionShareHtml(regionRecords, selectedRegion);
    showToast(
      'Region-only report created. Share this HTML file or upload it to your host for a public link.'
    );
  };

  const handleConfirmReset = () => {
    const seeded = generateSeedComplaints();
    setRecords(seeded);
    saveComplaints(seeded);
    setSelectedRegion('All regions');
    setSearchQuery('');
    setStatusFilter('');
    setPriorityFilter('');
    setDepartmentFilter('');
    setConfirmResetOpen(false);
    showToast('Demo data restored');
  };

  const headerCopy = VIEW_HEADERS[activeView];

  return (
    <div className="flex min-h-screen bg-[#F4F7FC] text-[#17233E]">
      <Sidebar
        activeView={activeView}
        onSelectView={handleSelectView}
        onExport={handleExportData}
        onRequestReset={() => setConfirmResetOpen(true)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          activeView={activeView}
          selectedRegion={selectedRegion}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-5 py-7 lg:px-8">
          <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#17233E] sm:text-[26px]">
                {headerCopy.title}
              </h1>
              <p className="mt-1 text-sm text-slate-500">{headerCopy.subtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <label
                htmlFor="region-filter"
                className="text-xs font-semibold text-slate-500"
              >
                Region
              </label>
              <select
                id="region-filter"
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                aria-label="Filter by region"
                className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-[#17233E] focus:border-[#3568E8] focus:outline-none"
              >
                <option value="All regions">All regions</option>
                {DISTRICTS.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleShareRegion}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-[#17233E] transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <Share2 className="h-4 w-4 text-slate-500" aria-hidden="true" />
                Share selected region
              </button>

              <button
                type="button"
                onClick={handleOpenCreate}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#3568E8] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#2955C8] whitespace-nowrap shrink-0"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Register complaint
              </button>
            </div>
          </div>

          <div className="space-y-5">
            <KpiStrip records={regionRecords} />

            {activeView === 'overview' && (
              <>
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <ActivityChart records={records} />
                  </div>
                  <div className="lg:col-span-5">
                    <DepartmentPerformance
                      records={regionRecords}
                      onSelectDepartment={(dept) => {
                        setDepartmentFilter(dept);
                        setActiveView('departments');
                      }}
                    />
                  </div>
                </div>

                <ComplaintsTable
                  records={regionRecords}
                  title={headerCopy.tableTitle}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  statusFilter={statusFilter}
                  onStatusFilterChange={setStatusFilter}
                  priorityFilter={priorityFilter}
                  onPriorityFilterChange={setPriorityFilter}
                  onEdit={handleOpenEdit}
                  onNextStatus={handleNextStatus}
                  onInspect={(c) => setInspectingComplaintId(c.id)}
                  onRegisterNew={handleOpenCreate}
                />
              </>
            )}

            {activeView === 'complaints' && (
              <ComplaintsTable
                records={regionRecords}
                title={headerCopy.tableTitle}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                statusFilter={statusFilter}
                onStatusFilterChange={setStatusFilter}
                priorityFilter={priorityFilter}
                onPriorityFilterChange={setPriorityFilter}
                departmentFilter={departmentFilter}
                onDepartmentFilterChange={setDepartmentFilter}
                onEdit={handleOpenEdit}
                onNextStatus={handleNextStatus}
                onInspect={(c) => setInspectingComplaintId(c.id)}
                onRegisterNew={handleOpenCreate}
              />
            )}

            {activeView === 'departments' && (
              <>
                <DepartmentsView
                  records={regionRecords}
                  selectedDepartment={departmentFilter}
                  onSelectDepartment={setDepartmentFilter}
                />
                <ComplaintsTable
                  records={regionRecords}
                  title={
                    departmentFilter
                      ? `${departmentFilter} complaints`
                      : headerCopy.tableTitle
                  }
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  statusFilter={statusFilter}
                  onStatusFilterChange={setStatusFilter}
                  priorityFilter={priorityFilter}
                  onPriorityFilterChange={setPriorityFilter}
                  departmentFilter={departmentFilter}
                  onDepartmentFilterChange={setDepartmentFilter}
                  onEdit={handleOpenEdit}
                  onNextStatus={handleNextStatus}
                  onInspect={(c) => setInspectingComplaintId(c.id)}
                  onRegisterNew={handleOpenCreate}
                />
              </>
            )}

            {activeView === 'analytics' && <AnalyticsView records={regionRecords} />}
          </div>
        </main>
      </div>

      <ComplaintModal
        open={modalOpen}
        editingComplaint={editingComplaint}
        defaultRegion={selectedRegion}
        duplicateWarning={duplicateWarning}
        onClearWarning={handleClearWarning}
        onClose={() => {
          setModalOpen(false);
          setEditingComplaint(null);
          setDuplicateWarning(null);
        }}
        onSave={handleSaveComplaint}
        onDelete={(c) => setPendingDelete(c)}
      />

      <ComplaintDetailModal
        complaint={inspectingComplaint}
        onClose={() => setInspectingComplaintId(null)}
        onEdit={handleOpenEdit}
        onNextStatus={handleNextStatus}
      />

      <ConfirmModal
        open={confirmResetOpen}
        title="Reset demo workspace?"
        description="This will replace your current complaint records with the original 8 sample grievance records. Any unsaved changes will be lost."
        confirmLabel="Restore demo data"
        destructive
        onCancel={() => setConfirmResetOpen(false)}
        onConfirm={handleConfirmReset}
      />

      <ConfirmModal
        open={Boolean(pendingDelete)}
        title={`Delete ${pendingDelete?.id ?? 'complaint'}?`}
        description={`Are you sure you want to remove "${pendingDelete?.subject ?? ''}" from this workspace? This action cannot be undone.`}
        confirmLabel="Delete complaint"
        destructive
        onCancel={() => setPendingDelete(null)}
        onConfirm={handleConfirmDelete}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-5 z-50 max-w-sm rounded-xl bg-[#0F172A] px-4 py-3 text-xs font-medium text-white shadow-xl"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
