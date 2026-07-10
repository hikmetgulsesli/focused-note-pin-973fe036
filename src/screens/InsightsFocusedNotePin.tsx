// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Insights - Focused Note Pin
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { ArrowRight, ArrowUp, BadgeHelp, BarChart3, CheckCircle2, CircleHelp, Download, Ellipsis, ListFilter, ListTodo, Menu, Pencil, Plus, Settings, TriangleAlert } from "lucide-react";


export type InsightsFocusedNotePinActionId = "create-new-1" | "menu-2" | "filter-insights-3" | "export-summary-4" | "more-horiz-5" | "operations-1" | "editor-2" | "insights-3" | "settings-4" | "help-5" | "privacy-policy-6" | "terms-of-service-7" | "support-8";

export interface InsightsFocusedNotePinProps {
  actions?: Partial<Record<InsightsFocusedNotePinActionId, () => void>>;

}

export function InsightsFocusedNotePin({ actions }: InsightsFocusedNotePinProps) {
  return (
    <>
      {/* Desktop SideNav */}
      <nav className="hidden md:flex flex-col h-full py-md bg-surface-container-low border-r border-outline-variant h-full w-64 z-10 transition-colors w-full md:w-72 md:flex-shrink-0">
      <div className="px-md mb-lg">
      <div className="flex items-center gap-sm mb-xs">
      <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-on-primary">
      <BadgeHelp  style={{fontVariationSettings: "'FILL' 1"}} className="text-[20px]" aria-hidden={true} focusable="false" />
      </div>
      <span className="font-headline-sm text-headline-sm font-bold text-primary">Focused Note Pin</span>
      </div>
      <span className="font-label-md text-label-md text-on-surface-variant ml-10">Productivity Workspace</span>
      </div>
      <div className="px-md mb-lg">
      <button className="w-full bg-primary text-on-primary font-label-md text-label-md py-sm px-md rounded hover:bg-primary-container transition-colors duration-200 flex items-center justify-center gap-sm" type="button" data-action-id="create-new-1" onClick={actions?.["create-new-1"]}>
      <Plus className="text-[18px]" aria-hidden={true} focusable="false" />
                      Create New
                  </button>
      </div>
      <div className="flex-1 overflow-y-auto px-sm flex flex-col gap-xs">
      <a className="flex items-center gap-md px-md py-sm rounded font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-highest transition-colors group" href="#" data-action-id="operations-1" onClick={(event) => { event.preventDefault(); actions?.["operations-1"]?.(); }}>
      <ListTodo className="text-[20px] group-hover:text-primary transition-colors" aria-hidden={true} focusable="false" />
                      Operations
                  </a>
      <a className="flex items-center gap-md px-md py-sm rounded font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-highest transition-colors group" href="#" data-action-id="editor-2" onClick={(event) => { event.preventDefault(); actions?.["editor-2"]?.(); }}>
      <Pencil className="text-[20px] group-hover:text-primary transition-colors" aria-hidden={true} focusable="false" />
                      Editor
                  </a>
      <a className="flex items-center gap-md px-md py-sm rounded font-label-md text-label-md border-l-4 border-primary text-primary bg-surface-container-high transition-colors scale-[0.98]" href="#" data-action-id="insights-3" onClick={(event) => { event.preventDefault(); actions?.["insights-3"]?.(); }}>
      <BarChart3  style={{fontVariationSettings: "'FILL' 1"}} className="text-[20px]" aria-hidden={true} focusable="false" />
                      Insights
                  </a>
      </div>
      <div className="px-sm mt-auto pt-md border-t border-outline-variant">
      <a className="flex items-center gap-md px-md py-sm rounded font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-highest transition-colors" href="#" data-action-id="settings-4" onClick={(event) => { event.preventDefault(); actions?.["settings-4"]?.(); }}>
      <Settings className="text-[20px]" aria-hidden={true} focusable="false" />
                      Settings
                  </a>
      <a className="flex items-center gap-md px-md py-sm rounded font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-highest transition-colors" href="#" data-action-id="help-5" onClick={(event) => { event.preventDefault(); actions?.["help-5"]?.(); }}>
      <CircleHelp className="text-[20px]" aria-hidden={true} focusable="false" />
                      Help
                  </a>
      </div>
      </nav>
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
      {/* Mobile TopNavBar */}
      <header className="md:hidden flex justify-between items-center px-margin w-full h-14 bg-surface-container-lowest border-b border-outline-variant flex-shrink-0 z-10">
      <div className="flex items-center gap-sm">
      <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-on-primary">
      <BadgeHelp  style={{fontVariationSettings: "'FILL' 1"}} className="text-[14px]" aria-hidden={true} focusable="false" />
      </div>
      <span className="font-headline-md text-headline-md font-bold text-on-surface">Focused Note Pin</span>
      </div>
      <button className="text-on-surface-variant hover:text-primary transition-colors" type="button" aria-label="Menu" data-action-id="menu-2" onClick={actions?.["menu-2"]}>
      <Menu aria-hidden={true} focusable="false" />
      </button>
      </header>
      {/* Scrollable Canvas */}
      <main className="flex-1 overflow-y-auto bg-background">
      <div className="max-w-7xl mx-auto w-full p-margin lg:p-xl space-y-lg">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-md mb-md">
      <div>
      <h1 className="font-headline-lg text-headline-lg text-on-surface">Insights</h1>
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">Overview of record trends and status distribution.</p>
      </div>
      <div className="flex items-center gap-sm">
      <button className="flex items-center gap-xs px-md py-sm bg-surface-container-lowest border border-outline-variant rounded font-label-md text-label-md text-secondary hover:bg-surface-container-low transition-colors" type="button" data-action-id="filter-insights-3" onClick={actions?.["filter-insights-3"]}>
      <ListFilter className="text-[18px]" aria-hidden={true} focusable="false" />
                                  Filter Insights
                              </button>
      <button className="flex items-center gap-xs px-md py-sm bg-surface-container-lowest border border-outline-variant rounded font-label-md text-label-md text-secondary hover:bg-surface-container-low transition-colors" type="button" data-action-id="export-summary-4" onClick={actions?.["export-summary-4"]}>
      <Download className="text-[18px]" aria-hidden={true} focusable="false" />
                                  Export Summary
                              </button>
      </div>
      </div>
      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md lg:gap-lg">
      {/* Metric Card: Completion Rate */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-md flex flex-col justify-between h-32 hover:shadow-[0_4px_12px_rgba(0,0,0,0.05)] transition-shadow">
      <div className="flex justify-between items-start">
      <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Completion Rate</span>
      <CheckCircle2 className="text-outline-variant text-[20px]" aria-hidden={true} focusable="false" />
      </div>
      <div className="flex items-baseline gap-sm">
      <span className="font-headline-lg text-headline-lg text-on-surface" style={{fontSize: "32px", lineHeight: "40px"}}>84%</span>
      <span className="font-label-md text-label-md text-secondary flex items-center"><ArrowUp className="text-[14px]" aria-hidden={true} focusable="false" /> 2.4%</span>
      </div>
      </div>
      {/* Metric Card: Avg Pins */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-md flex flex-col justify-between h-32 hover:shadow-[0_4px_12px_rgba(0,0,0,0.05)] transition-shadow">
      <div className="flex justify-between items-start">
      <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Avg Pins per Day</span>
      <BadgeHelp className="text-outline-variant text-[20px]" aria-hidden={true} focusable="false" />
      </div>
      <div className="flex items-baseline gap-sm">
      <span className="font-headline-lg text-headline-lg text-on-surface" style={{fontSize: "32px", lineHeight: "40px"}}>12.5</span>
      <span className="font-label-md text-label-md text-outline flex items-center">stable</span>
      </div>
      </div>
      {/* Actionable Hints */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-md flex flex-col h-32 hover:shadow-[0_4px_12px_rgba(0,0,0,0.05)] transition-shadow relative overflow-hidden group cursor-pointer">
      <div className="absolute top-0 left-0 w-1 h-full bg-error"></div>
      <div className="flex justify-between items-start mb-sm ml-sm">
      <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Follow-up Required</span>
      <TriangleAlert className="text-error text-[20px]" aria-hidden={true} focusable="false" />
      </div>
      <div className="ml-sm mt-auto">
      <span className="font-headline-md text-headline-md text-on-surface block">3 Overdue Pins</span>
      <span className="font-body-sm text-body-sm text-on-surface-variant group-hover:text-primary transition-colors flex items-center gap-xs mt-xs">Review now <ArrowRight className="text-[14px]" aria-hidden={true} focusable="false" /></span>
      </div>
      </div>
      {/* State Distribution Chart */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-md lg:col-span-2 flex flex-col min-h-[300px]">
      <div className="flex justify-between items-center mb-lg border-b border-surface-variant pb-sm">
      <h2 className="font-headline-md text-headline-md text-on-surface">Pins by Status</h2>
      <button className="text-on-surface-variant hover:text-primary transition-colors" type="button" aria-label="More Horiz" data-action-id="more-horiz-5" onClick={actions?.["more-horiz-5"]}>
      <Ellipsis className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      {/* Pseudo Chart Structure (Dense UI approach) */}
      <div className="flex-1 flex flex-col justify-center gap-lg px-sm">
      {/* Status Row 1 */}
      <div className="flex items-center gap-md">
      <div className="w-32 font-label-md text-label-md text-on-surface-variant flex items-center gap-xs">
      <div className="w-2 h-2 rounded-full bg-primary"></div> Completed
                                      </div>
      <div className="flex-1 h-2 bg-surface-container rounded-full overflow-hidden">
      <div className="h-full bg-primary" style={{width: "65%"}}></div>
      </div>
      <div className="w-12 text-right font-code text-code text-on-surface">342</div>
      </div>
      {/* Status Row 2 */}
      <div className="flex items-center gap-md">
      <div className="w-32 font-label-md text-label-md text-on-surface-variant flex items-center gap-xs">
      <div className="w-2 h-2 rounded-full bg-secondary-fixed-dim"></div> In Progress
                                      </div>
      <div className="flex-1 h-2 bg-surface-container rounded-full overflow-hidden">
      <div className="h-full bg-secondary-fixed-dim" style={{width: "25%"}}></div>
      </div>
      <div className="w-12 text-right font-code text-code text-on-surface">128</div>
      </div>
      {/* Status Row 3 */}
      <div className="flex items-center gap-md">
      <div className="w-32 font-label-md text-label-md text-on-surface-variant flex items-center gap-xs">
      <div className="w-2 h-2 rounded-full bg-outline-variant"></div> Backlog
                                      </div>
      <div className="flex-1 h-2 bg-surface-container rounded-full overflow-hidden">
      <div className="h-full bg-outline-variant" style={{width: "10%"}}></div>
      </div>
      <div className="w-12 text-right font-code text-code text-on-surface">45</div>
      </div>
      </div>
      </div>
      {/* Recent Activity Feed */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-md flex flex-col min-h-[300px]">
      <div className="flex justify-between items-center mb-md border-b border-surface-variant pb-sm">
      <h2 className="font-headline-md text-headline-md text-on-surface">Recent Activity</h2>
      <span className="font-label-md text-label-md text-primary cursor-pointer hover:underline">View All</span>
      </div>
      <div className="flex-1 overflow-y-auto pr-sm -mr-sm space-y-sm">
      {/* Activity Item 1 */}
      <div className="flex gap-sm p-sm hover:bg-surface-container-low rounded transition-colors">
      <div className="w-8 h-8 rounded-full bg-surface-container-high flex-shrink-0 flex items-center justify-center">
      <img className="w-full h-full object-cover rounded-full" data-alt="A small, professional headshot portrait of a corporate employee on a plain white background, sharp focus, well-lit studio lighting, neutral business attire, minimalistic style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD76fJbuuFWBYxKLy7od9UpTOEPi9UPgOmA4SKXzEVVneiJvK29l5cSCKTkVqucdm06-znWXt6Gd_V4pSCXA2wVyrz9v5M8DsMzxBnbiOkkF7QZQT8LwInM_YRdVLFd1FUE7_7-ebqKy7vjJ5kcBx_wPxpoGbBQBHda9gc5NvDGHXu0xWITtd1qBh3K4DJd-goZL3c7I3xaJNx7AvUbkyEAS1niytSHeYZYxEsrmDdxXc0rn6XXP0hreKqR6-d0w-XEAyTM1HRv02k" />
      </div>
      <div>
      <p className="font-body-sm text-body-sm text-on-surface"><span className="font-medium">Sarah Jenkins</span> updated status of <span className="font-medium">Q3 Strategy Pin</span> to In Progress.</p>
      <p className="font-label-md text-label-md text-outline mt-xs">2 hours ago</p>
      </div>
      </div>
      {/* Activity Item 2 */}
      <div className="flex gap-sm p-sm hover:bg-surface-container-low rounded transition-colors">
      <div className="w-8 h-8 rounded-full bg-surface-container-high flex-shrink-0 flex items-center justify-center">
      <BadgeHelp className="text-secondary text-[16px]" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <p className="font-body-sm text-body-sm text-on-surface"><span className="font-medium">System</span> added a new automated insight note to <span className="font-medium">Revenue Targets</span>.</p>
      <p className="font-label-md text-label-md text-outline mt-xs">5 hours ago</p>
      </div>
      </div>
      {/* Activity Item 3 */}
      <div className="flex gap-sm p-sm hover:bg-surface-container-low rounded transition-colors">
      <div className="w-8 h-8 rounded-full bg-surface-container-high flex-shrink-0 flex items-center justify-center">
      <img className="w-full h-full object-cover rounded-full" data-alt="A minimalist close-up profile photo of a person wearing glasses looking off-camera, muted tones, professional corporate environment lighting, soft focus background." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXAqoknfGdfVnc-bz272C8RZc2pjfD6esYvrTnZ5U_Gxwz0wZvw98up310MO827dpF8FOmAWD6esFr6DOgiHRq1avMUI5NPqvDtsBRciH_h9zAU78gNJ0oMoEwef1wgQo89I8ZuXrP-5rg6NJq6mZGUn6xquvJUQDHP1V0xHhc1htn3JtxPUaMWUNG1uMChW9qo9PqJOcxex1fYDAmI6A7Ok4HCaqoil4XZSkHRLeVOw2J3E00_bYd_dXwOPKfe4_eHT-PLyKcwUI" />
      </div>
      <div>
      <p className="font-body-sm text-body-sm text-on-surface"><span className="font-medium">David Chen</span> completed <span className="font-medium">Onboarding Documentation</span>.</p>
      <p className="font-label-md text-label-md text-outline mt-xs">Yesterday at 14:30</p>
      </div>
      </div>
      {/* Activity Item 4 */}
      <div className="flex gap-sm p-sm hover:bg-surface-container-low rounded transition-colors">
      <div className="w-8 h-8 rounded-full bg-surface-container-high flex-shrink-0 flex items-center justify-center">
      <Pencil className="text-secondary text-[16px]" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <p className="font-body-sm text-body-sm text-on-surface"><span className="font-medium">Elena Rodriguez</span> edited the description of <span className="font-medium">Design System V2</span>.</p>
      <p className="font-label-md text-label-md text-outline mt-xs">Yesterday at 09:15</p>
      </div>
      </div>
      </div>
      </div>
      </div>
      </div>
      {/* Footer */}
      <footer className="w-full py-sm bg-surface-container-lowest border-t border-outline-variant flex justify-between items-center px-margin max-w-7xl mx-auto mt-auto">
      <span className="font-label-md text-label-md text-on-surface-variant">© 2024 Focused Note Pin. All rights reserved.</span>
      <div className="flex gap-md">
      <a className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-opacity duration-200" href="#" data-action-id="privacy-policy-6" onClick={(event) => { event.preventDefault(); actions?.["privacy-policy-6"]?.(); }}>Privacy Policy</a>
      <a className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-opacity duration-200" href="#" data-action-id="terms-of-service-7" onClick={(event) => { event.preventDefault(); actions?.["terms-of-service-7"]?.(); }}>Terms of Service</a>
      <a className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-opacity duration-200" href="#" data-action-id="support-8" onClick={(event) => { event.preventDefault(); actions?.["support-8"]?.(); }}>Support</a>
      </div>
      </footer>
      </main>
      </div>
    </>
  );
}
