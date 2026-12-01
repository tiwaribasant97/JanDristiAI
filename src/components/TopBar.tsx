import { ChevronRight, Menu } from 'lucide-react';
import { ViewMode } from '../types/complaint';

interface TopBarProps {
  activeView: ViewMode;
  selectedRegion: string;
  onOpenMobileMenu: () => void;
}

const VIEW_LABELS: Record<ViewMode, string> = {
  overview: 'Overview',
  complaints: 'Complaints',
  departments: 'Departments',
  analytics: 'Analytics',
};

export function TopBar({ activeView, selectedRegion, onOpenMobileMenu }: TopBarProps) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-6 border-b border-slate-200 bg-white px-5 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <nav className="flex min-w-0 items-center gap-1.5 text-sm" aria-label="Breadcrumb">
          <span className="text-slate-500 whitespace-nowrap">Workspace</span>
          <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
          <span className="font-semibold text-[#17233E] whitespace-nowrap">
            {VIEW_LABELS[activeView]}
          </span>
          {selectedRegion !== 'All regions' && (
            <>
              <span className="mx-1 text-slate-300" aria-hidden="true">
                /
              </span>
              <span className="truncate font-medium text-[#3568E8]">{selectedRegion}</span>
            </>
          )}
        </nav>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <span className="hidden text-xs font-medium text-slate-500 sm:inline whitespace-nowrap">
          Administrator
        </span>
        <div
          className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#EDF2FF] font-display text-sm font-bold text-[#3568E8]"
          title="Administrator"
        >
          A
        </div>
      </div>
    </header>
  );
}
