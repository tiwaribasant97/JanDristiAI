import {
  BarChart3,
  Building2,
  Download,
  FileText,
  LayoutGrid,
  RotateCcw,
  X,
} from 'lucide-react';
import { ViewMode } from '../types/complaint';

interface SidebarProps {
  activeView: ViewMode;
  onSelectView: (view: ViewMode) => void;
  onExport: () => void;
  onRequestReset: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const WORKSPACE_ITEMS: { id: ViewMode; label: string; icon: typeof LayoutGrid }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'complaints', label: 'Complaints', icon: FileText },
  { id: 'departments', label: 'Departments', icon: Building2 },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

export function Sidebar({
  activeView,
  onSelectView,
  onExport,
  onRequestReset,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const navContent = (
    <div className="flex h-full flex-col bg-[#0F172A] px-4 py-6 text-slate-300">
      <div className="flex items-center justify-between px-2.5">
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#3568E8] to-[#20B99C] font-display text-base font-extrabold text-white">
            N
          </div>
          <span className="font-display text-lg font-extrabold tracking-tight text-white whitespace-nowrap">
            Nivaran<span className="text-[#5EEAD4]">X</span>
          </span>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
          aria-label="Close navigation menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-8">
        <p className="px-3 text-[11px] font-semibold tracking-wider text-slate-400">
          Workspace
        </p>
        <nav className="mt-2 space-y-1" aria-label="Workspace navigation">
          {WORKSPACE_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectView(item.id);
                  onCloseMobile();
                }}
                className={`flex min-h-[42px] w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#1E293B] text-white'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#5EEAD4]' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="mt-7">
        <p className="px-3 text-[11px] font-semibold tracking-wider text-slate-400">
          System
        </p>
        <div className="mt-2 space-y-1">
          <button
            type="button"
            onClick={() => {
              onExport();
              onCloseMobile();
            }}
            className="flex min-h-[42px] w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/70 hover:text-white whitespace-nowrap"
          >
            <Download className="h-4 w-4 shrink-0 text-slate-400" />
            <span>Export data</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onRequestReset();
              onCloseMobile();
            }}
            className="flex min-h-[42px] w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/70 hover:text-white whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4 shrink-0 text-slate-400" />
            <span>Reset demo</span>
          </button>
        </div>
      </div>

      <div className="mt-auto border-t border-slate-800 px-3 pt-4 text-xs leading-relaxed text-slate-400">
        <p className="font-medium text-slate-300">NivaranX</p>
        <p className="mt-0.5">Grievance Intelligence</p>
        <p className="mt-2 text-slate-500">Local browser workspace</p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden w-[250px] shrink-0 lg:block">{navContent}</aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-slate-950/60 transition-opacity"
            onClick={onCloseMobile}
          />
          <aside className="relative z-50 w-[260px] max-w-[80vw] shrink-0 shadow-xl">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
