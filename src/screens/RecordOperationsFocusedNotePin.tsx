// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Record Operations - Focused Note Pin
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BadgeHelp, BarChart3, Bell, CalendarDays, CircleHelp, FileText, Info, ListTodo, Pencil, Plus, Search, Settings, X } from "lucide-react";


export type RecordOperationsFocusedNotePinActionId = "create-new-1" | "notifications-2" | "settings-3" | "date-range-4" | "add-5" | "retry-load-6" | "select-7" | "select-8" | "select-9" | "select-10" | "close-11" | "edit-12" | "open-full-13" | "operations-1" | "editor-2" | "insights-3" | "settings-4" | "help-5";

export interface RecordOperationsFocusedNotePinProps {
  actions?: Partial<Record<RecordOperationsFocusedNotePinActionId, () => void>>;

}

export function RecordOperationsFocusedNotePin({ actions }: RecordOperationsFocusedNotePinProps) {
  return (
    <>
      {/* Side NavBar (Desktop) */}
      <nav className="hidden md:flex flex-col h-full w-64 fixed left-0 top-0 bg-surface-container-low border-r border-outline-variant py-md z-20">
      <div className="px-gutter mb-lg">
      <h1 className="font-headline-sm text-headline-sm font-bold text-primary flex items-center gap-2">
      <img className="w-6 h-6 object-contain" data-alt="A clean, minimalist vector graphic of a stylized pushpin or note icon in a deep indigo color, set against a transparent background, suitable for a professional software application logo." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCE0JdIQQwTAvUJGkij3A3CgDjjH2PTtaPeyp_tBvqcyXHGKEq1dOf42CLiVIQY-OjlKQ6XcmU7lZcEBYTSI9jG48pzlH3fz2_T3mG0cpMhOt7ifuDXObpelhimuQIXvO5NdzeLvd_VkU4DMc9FCGJ8KGW2F9cUPYP4EmUua0zmYu0BxZh4kvqPYp-6MhBU9V-EeoTBtX08IIa5-_wcH-lWHem8MBZHlhCoLVwsSQN3DUDWp7ua9HKcMUF4ZZ0LwIMzMcAK4skCtH4" />
                      Focused Note Pin
                  </h1>
      <p className="font-label-md text-label-md text-on-surface-variant mt-1">Productivity Workspace</p>
      </div>
      <div className="px-gutter mb-md">
      <button className="w-full bg-primary hover:bg-primary-container text-on-primary font-body-md text-body-md py-2 px-4 rounded flex items-center justify-center gap-2 transition-colors" type="button" data-action-id="create-new-1" onClick={actions?.["create-new-1"]}>
      <Plus className="text-[18px]" aria-hidden={true} focusable="false" />
                      Create New
                  </button>
      </div>
      <ul className="flex-1 px-sm space-y-1 overflow-y-auto">
      <li>
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg border-l-4 border-primary text-primary bg-surface-container-high transition-colors" href="#" data-action-id="operations-1" onClick={(event) => { event.preventDefault(); actions?.["operations-1"]?.(); }}>
      <ListTodo aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Operations</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg border-l-4 border-transparent text-on-surface-variant hover:bg-surface-container-highest transition-colors" href="#" data-action-id="editor-2" onClick={(event) => { event.preventDefault(); actions?.["editor-2"]?.(); }}>
      <Pencil aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Editor</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg border-l-4 border-transparent text-on-surface-variant hover:bg-surface-container-highest transition-colors" href="#" data-action-id="insights-3" onClick={(event) => { event.preventDefault(); actions?.["insights-3"]?.(); }}>
      <BarChart3 aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Insights</span>
      </a>
      </li>
      </ul>
      <div className="mt-auto px-sm pt-md border-t border-outline-variant">
      <ul className="space-y-1">
      <li>
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container-highest transition-colors" href="#" data-action-id="settings-4" onClick={(event) => { event.preventDefault(); actions?.["settings-4"]?.(); }}>
      <Settings aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Settings</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container-highest transition-colors" href="#" data-action-id="help-5" onClick={(event) => { event.preventDefault(); actions?.["help-5"]?.(); }}>
      <CircleHelp aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Help</span>
      </a>
      </li>
      </ul>
      </div>
      </nav>
      {/* Top NavBar (Mobile Only) */}
      <header className="md:hidden flex justify-between items-center px-margin w-full h-14 bg-surface-container-lowest border-b border-outline-variant fixed top-0 z-20">
      <h1 className="font-headline-md text-headline-md font-bold text-on-surface">Focused Note Pin</h1>
      <div className="flex items-center gap-2">
      <button className="text-on-secondary-fixed-variant hover:text-primary transition-colors" type="button" aria-label="Notifications" data-action-id="notifications-2" onClick={actions?.["notifications-2"]}>
      <Bell aria-hidden={true} focusable="false" />
      </button>
      <button className="text-on-secondary-fixed-variant hover:text-primary transition-colors" type="button" aria-label="Settings" data-action-id="settings-3" onClick={actions?.["settings-3"]}>
      <Settings aria-hidden={true} focusable="false" />
      </button>
      </div>
      </header>
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col md:ml-64 pt-14 md:pt-0 h-full overflow-hidden bg-background">
      {/* Header / Controls Toolbar */}
      <div className="px-margin py-md border-b border-outline-variant bg-surface-container-lowest flex flex-col sm:flex-row sm:items-center justify-between gap-4 z-10 shrink-0">
      <div className="flex-1 max-w-md relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" aria-hidden={true} focusable="false" />
      <input className="w-full pl-10 pr-4 py-2 bg-surface border border-outline-variant rounded font-body-sm text-body-sm focus:border-primary focus:ring-2 focus:ring-primary-fixed-dim outline-none transition-colors" placeholder="Search records..." type="text" />
      </div>
      <div className="flex items-center gap-3">
      <div className="flex items-center gap-2">
      <select className="bg-surface border border-outline-variant rounded px-3 py-2 font-label-md text-label-md text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none">
      <option>All Statuses</option>
      <option>Active</option>
      <option>Archived</option>
      </select>
      <button className="flex items-center gap-2 px-3 py-2 bg-surface border border-outline-variant rounded font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-low transition-colors" type="button" data-action-id="date-range-4" onClick={actions?.["date-range-4"]}>
      <CalendarDays className="text-[16px]" aria-hidden={true} focusable="false" />
                              Date Range
                          </button>
      </div>
      <button className="md:hidden bg-primary text-on-primary p-2 rounded flex items-center justify-center" type="button" aria-label="Add" data-action-id="add-5" onClick={actions?.["add-5"]}>
      <Plus aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      {/* Scrollable Content */}
      <div className="flex-1 overflow-auto p-margin flex flex-col lg:flex-row gap-margin">
      {/* Left/Main Column: Metrics & Table */}
      <div className="flex-1 flex flex-col min-w-0">
      {/* Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-margin shrink-0">
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-md">
      <p className="font-label-md text-label-md text-on-surface-variant mb-1">Total Records</p>
      <p className="font-headline-lg text-headline-lg text-on-surface">1,248</p>
      </div>
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-md">
      <p className="font-label-md text-label-md text-on-surface-variant mb-1">Active Pins</p>
      <p className="font-headline-lg text-headline-lg text-on-surface">892</p>
      </div>
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-md">
      <p className="font-label-md text-label-md text-on-surface-variant mb-1">Last Synced</p>
      <p className="font-headline-lg text-headline-lg text-on-surface flex items-center gap-2">
      <span className="w-2 h-2 rounded-full bg-[#16a34a]"></span>
                                  2m ago
                              </p>
      </div>
      </div>
      {/* Error/Empty State Banner (Hidden by default, shown for example) */}
      <div className="hidden bg-surface-container-low border border-outline-variant rounded-lg p-md mb-margin flex items-center justify-between">
      <div className="flex items-center gap-3">
      <Info className="text-secondary" aria-hidden={true} focusable="false" />
      <p className="font-body-md text-body-md text-on-surface-variant">Unable to load recent records.</p>
      </div>
      <button className="px-4 py-1.5 border border-outline-variant bg-surface-container-lowest rounded font-label-md text-label-md hover:bg-surface-container-low transition-colors" type="button" data-action-id="retry-load-6" onClick={actions?.["retry-load-6"]}>
                              Retry Load
                          </button>
      </div>
      {/* Primary Records Table */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg flex-1 overflow-hidden flex flex-col">
      <div className="overflow-x-auto flex-1">
      <table className="w-full text-left border-collapse">
      <thead>
      <tr className="bg-surface-bright border-b border-outline-variant">
      <th className="py-2 px-4 font-label-md text-label-md text-on-surface-variant whitespace-nowrap">Pin Title</th>
      <th className="py-2 px-4 font-label-md text-label-md text-on-surface-variant whitespace-nowrap">Created Date</th>
      <th className="py-2 px-4 font-label-md text-label-md text-on-surface-variant whitespace-nowrap">Status</th>
      <th className="py-2 px-4 font-label-md text-label-md text-on-surface-variant text-right whitespace-nowrap">Actions</th>
      </tr>
      </thead>
      <tbody className="font-body-sm text-body-sm divide-y divide-outline-variant">
      {/* Row 1 (Active) */}
      <tr className="hover:bg-surface-container-low transition-colors group relative">
      <td className="py-3 px-4 flex items-center gap-3">
      <div className="w-[3px] h-full absolute left-0 top-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <FileText className="text-on-surface-variant text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-medium text-on-surface">Q3 Architecture Review</span>
      </td>
      <td className="py-3 px-4 text-on-surface-variant">Oct 24, 2023</td>
      <td className="py-3 px-4">
      <span className="inline-flex items-center gap-1.5 bg-[#dcfce7] text-[#166534] px-2 py-0.5 rounded text-[11px] font-medium tracking-wide">
      <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a]"></span>
                                                  Active
                                              </span>
      </td>
      <td className="py-3 px-4 text-right">
      <button className="text-primary font-label-md text-label-md hover:underline" type="button" data-action-id="select-7" onClick={actions?.["select-7"]}>Select</button>
      </td>
      </tr>
      {/* Row 2 */}
      <tr className="hover:bg-surface-container-low transition-colors group relative">
      <td className="py-3 px-4 flex items-center gap-3">
      <div className="w-[3px] h-full absolute left-0 top-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <FileText className="text-on-surface-variant text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-medium text-on-surface">Client Onboarding Protocol</span>
      </td>
      <td className="py-3 px-4 text-on-surface-variant">Oct 22, 2023</td>
      <td className="py-3 px-4">
      <span className="inline-flex items-center gap-1.5 bg-surface-container text-on-surface-variant px-2 py-0.5 rounded text-[11px] font-medium tracking-wide">
      <span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
                                                  Draft
                                              </span>
      </td>
      <td className="py-3 px-4 text-right">
      <button className="text-primary font-label-md text-label-md hover:underline" type="button" data-action-id="select-8" onClick={actions?.["select-8"]}>Select</button>
      </td>
      </tr>
      {/* Row 3 */}
      <tr className="bg-surface-container-low border-l-2 border-primary">
      <td className="py-3 px-4 flex items-center gap-3">
      <FileText className="text-on-surface-variant text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-medium text-on-surface">Infrastructure Migration Notes</span>
      </td>
      <td className="py-3 px-4 text-on-surface-variant">Oct 18, 2023</td>
      <td className="py-3 px-4">
      <span className="inline-flex items-center gap-1.5 bg-[#dcfce7] text-[#166534] px-2 py-0.5 rounded text-[11px] font-medium tracking-wide">
      <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a]"></span>
                                                  Active
                                              </span>
      </td>
      <td className="py-3 px-4 text-right">
      <button className="text-primary font-label-md text-label-md hover:underline" type="button" data-action-id="select-9" onClick={actions?.["select-9"]}>Select</button>
      </td>
      </tr>
      {/* Row 4 */}
      <tr className="hover:bg-surface-container-low transition-colors group relative">
      <td className="py-3 px-4 flex items-center gap-3">
      <div className="w-[3px] h-full absolute left-0 top-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <BadgeHelp className="text-on-surface-variant text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-medium text-on-surface">2022 Financial Archives</span>
      </td>
      <td className="py-3 px-4 text-on-surface-variant">Jan 12, 2023</td>
      <td className="py-3 px-4">
      <span className="inline-flex items-center gap-1.5 bg-[#fef3c7] text-[#92400e] px-2 py-0.5 rounded text-[11px] font-medium tracking-wide">
      <span className="w-1.5 h-1.5 rounded-full bg-[#d97706]"></span>
                                                  Archived
                                              </span>
      </td>
      <td className="py-3 px-4 text-right">
      <button className="text-primary font-label-md text-label-md hover:underline" type="button" data-action-id="select-10" onClick={actions?.["select-10"]}>Select</button>
      </td>
      </tr>
      </tbody>
      </table>
      </div>
      </div>
      </div>
      {/* Right Column: Preview Panel (Desktop only or responsive side-by-side) */}
      <aside className="hidden lg:flex flex-col w-80 bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden shrink-0">
      <div className="p-md border-b border-outline-variant bg-surface-bright flex items-center justify-between">
      <h2 className="font-headline-md text-headline-md font-semibold text-on-surface">Preview</h2>
      <button className="text-on-surface-variant hover:text-on-surface" type="button" aria-label="Close" data-action-id="close-11" onClick={actions?.["close-11"]}>
      <X className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      <div className="p-md flex-1 overflow-y-auto">
      <div className="mb-6">
      <span className="inline-flex items-center gap-1.5 bg-[#dcfce7] text-[#166534] px-2 py-0.5 rounded text-[11px] font-medium tracking-wide mb-3">
      <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a]"></span>
                                  Active
                              </span>
      <h3 className="font-headline-lg text-headline-lg font-bold text-on-surface mb-2">Infrastructure Migration Notes</h3>
      <p className="font-label-md text-label-md text-on-surface-variant">Created: Oct 18, 2023 • by System Admin</p>
      </div>
      <div className="space-y-4 font-body-sm text-body-sm text-on-surface-variant">
      <div>
      <strong className="font-label-md text-label-md text-on-surface block mb-1 uppercase tracking-wider">Tags</strong>
      <div className="flex gap-2 flex-wrap">
      <span className="bg-surface-container-high px-2 py-1 rounded text-xs text-on-surface">DevOps</span>
      <span className="bg-surface-container-high px-2 py-1 rounded text-xs text-on-surface">Q4</span>
      </div>
      </div>
      <div>
      <strong className="font-label-md text-label-md text-on-surface block mb-1 uppercase tracking-wider">Summary</strong>
      <p className="leading-relaxed">Key metrics and procedural notes regarding the transition from legacy on-prem servers to AWS cloud infrastructure. Ensure port configurations align with security policy v2.4.</p>
      </div>
      <div className="p-3 bg-surface-container border border-outline-variant rounded font-code text-code text-on-surface-variant overflow-x-auto">
                                  AWS_REGION="us-east-1"<br />
                                  MIG_STATUS="in_progress"<br />
                                  THREADS=4
                              </div>
      </div>
      </div>
      <div className="p-md border-t border-outline-variant bg-surface-bright flex gap-3">
      <button className="flex-1 bg-surface-container-lowest border border-outline-variant text-on-surface font-label-md text-label-md py-2 rounded hover:bg-surface-container-low transition-colors" type="button" data-action-id="edit-12" onClick={actions?.["edit-12"]}>
                              Edit
                          </button>
      <button className="flex-1 bg-primary text-on-primary font-label-md text-label-md py-2 rounded hover:bg-primary-container transition-colors" type="button" data-action-id="open-full-13" onClick={actions?.["open-full-13"]}>
                              Open Full
                          </button>
      </div>
      </aside>
      </div>
      </main>
    </>
  );
}
