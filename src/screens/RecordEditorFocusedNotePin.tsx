// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Record Editor - Focused Note Pin
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { ArrowLeft, Check, ChevronDown, LoaderCircle } from "lucide-react";


export type RecordEditorFocusedNotePinActionId = "back-to-operations-1" | "cancel-2" | "save-record-3";

export interface RecordEditorFocusedNotePinProps {
  actions?: Partial<Record<RecordEditorFocusedNotePinActionId, () => void>>;

}

export function RecordEditorFocusedNotePin({ actions }: RecordEditorFocusedNotePinProps) {
  return (
    <>
      {/* Top Navigation (Suppressed per instructions for linear/transactional intent, but context implies we are deep in editing. A header is needed for the 'Back' action. Creating a focused contextual header) */}
      <header className="bg-surface-container-lowest border-b border-outline-variant w-full h-14 flex items-center px-margin sticky top-0 z-50">
      <div className="flex-1 flex items-center gap-sm">
      <button aria-label="Back to Operations" className="text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center h-8 w-8 rounded-full hover:bg-surface-container-low" type="button" data-action-id="back-to-operations-1" onClick={actions?.["back-to-operations-1"]}>
      <ArrowLeft className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <div className="h-4 w-[1px] bg-outline-variant mx-2"></div>
      <span className="font-headline-md text-headline-md font-bold text-on-surface">Edit Record</span>
      </div>
      <div className="flex items-center gap-md">
      <span className="inline-flex items-center gap-xs px-2 py-1 bg-surface-container-low rounded text-on-surface-variant font-label-md text-label-md">
      <span className="w-2 h-2 rounded-full bg-outline"></span>
                      Draft - Unsaved Changes
                  </span>
      </div>
      </header>
      {/* Main Content Canvas */}
      <main className="flex-1 flex flex-col items-center py-xl px-margin">
      <div className="w-full max-w-3xl bg-surface-container-lowest border border-outline-variant rounded-lg p-lg shadow-sm mb-[100px]">
      <form className="space-y-xl" id="record-form">
      {/* Header Info */}
      <div>
      <h2 className="font-headline-lg text-headline-lg text-on-surface mb-xs">Pin Details</h2>
      <p className="font-body-md text-body-md text-on-surface-variant">Update the core information for this pinned record.</p>
      </div>
      <hr className="border-t border-outline-variant" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
      {/* Pin Title (Required) */}
      <div className="md:col-span-2">
      <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="pin_title">
                                  Pin Title <span className="text-error">*</span>
      </label>
      <div className="relative rounded-DEFAULT border border-outline-variant bg-surface-container-lowest input-focus-ring transition-colors duration-200 group">
      <input aria-describedby="title-error" className="block w-full border-0 bg-transparent py-2 px-3 text-on-surface placeholder:text-outline focus:ring-0 font-body-md text-body-md" id="pin_title" name="pin_title" placeholder="Enter a descriptive title" required={true} type="text" />
      </div>
      <p className="mt-1 font-body-sm text-body-sm text-error hidden" id="title-error">Title is required.</p>
      </div>
      {/* Pin Category */}
      <div>
      <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="pin_category">
                                  Pin Category
                              </label>
      <div className="relative rounded-DEFAULT border border-outline-variant bg-surface-container-lowest input-focus-ring transition-colors duration-200">
      <select className="block w-full border-0 bg-transparent py-2 pl-3 pr-10 text-on-surface focus:ring-0 font-body-md text-body-md appearance-none" id="pin_category" name="pin_category">
      <option disabled={true} selected={true} value="">Select a category</option>
      <option value="operations">Operations</option>
      <option value="research">Research</option>
      <option value="archived">Archived</option>
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
      <ChevronDown className="text-outline" aria-hidden={true} focusable="false" />
      </div>
      </div>
      </div>
      {/* Due Date */}
      <div>
      <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="due_date">
                                  Due Date
                              </label>
      <div className="relative rounded-DEFAULT border border-outline-variant bg-surface-container-lowest input-focus-ring transition-colors duration-200">
      <input className="block w-full border-0 bg-transparent py-2 px-3 text-on-surface focus:ring-0 font-body-md text-body-md [color-scheme:light]" id="due_date" name="due_date" type="date" />
      </div>
      </div>
      {/* Description (Optional) */}
      <div className="md:col-span-2">
      <div className="flex justify-between items-baseline mb-xs">
      <label className="block font-label-md text-label-md text-on-surface" htmlFor="description">
                                      Description
                                  </label>
      <span className="font-body-sm text-body-sm text-on-surface-variant">Optional</span>
      </div>
      <div className="relative rounded-DEFAULT border border-outline-variant bg-surface-container-lowest input-focus-ring transition-colors duration-200">
      <textarea className="block w-full border-0 bg-transparent py-2 px-3 text-on-surface placeholder:text-outline focus:ring-0 font-body-md text-body-md resize-y" id="description" name="description" placeholder="Add additional context or notes here..." rows={5}></textarea>
      </div>
      </div>
      </div>
      </form>
      </div>
      </main>
      {/* Sticky Footer for Actions */}
      <div className="fixed bottom-0 left-0 w-full bg-surface-container-lowest border-t border-outline-variant py-sm px-margin shadow-[0_-4px_12px_rgba(0,0,0,0.05)] z-40">
      <div className="max-w-3xl mx-auto flex items-center justify-end gap-md">
      <button className="px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded text-secondary font-label-md text-label-md hover:bg-surface-container-low transition-colors" data-action="ACT_CANCEL_EDIT" type="button" data-action-id="cancel-2" onClick={actions?.["cancel-2"]}>
                      Cancel
                  </button>
      <button className="px-4 py-2 bg-primary text-on-primary rounded font-label-md text-label-md hover:bg-primary-container transition-colors shadow-sm" data-action="ACT_SAVE_RECORD" type="button" data-action-id="save-record-3" onClick={actions?.["save-record-3"]}>
                      Save Record
                  </button>
      </div>
      </div>
      
    </>
  );
}
