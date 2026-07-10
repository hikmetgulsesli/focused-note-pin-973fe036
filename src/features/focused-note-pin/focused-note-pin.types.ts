// src/features/focused-note-pin/focused-note-pin.types.ts
//
// Shared app-shell type definitions for the Focused Note Pin product.
// Other stories (Record Operations, Record Editor, Insights) import these
// to keep their screens aligned with the shell state contract.

export const SURFACE_IDS = [
  'SURF_RECORD_OPERATIONS',
  'SURF_RECORD_EDITOR',
  'SURF_INSIGHTS',
] as const;

export type SurfaceId = (typeof SURFACE_IDS)[number];

export const PANEL_IDS = [
  'list',
  'preview',
  'filters',
  'details',
] as const;

export type ActivePanel = (typeof PANEL_IDS)[number];

export const RECORD_STATUSES = [
  'active',
  'pinned',
  'draft',
  'archived',
] as const;

export type RecordStatus = (typeof RECORD_STATUSES)[number];

export const STORAGE_STATUSES = [
  'idle',
  'loading',
  'ready',
  'error',
] as const;

export type StorageStatus = (typeof STORAGE_STATUSES)[number];

export interface NoteRecord {
  id: string;
  title: string;
  content: string;
  status: RecordStatus;
  category?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ValidationError {
  field: string;
  message: string;
}

export interface RecordCounts {
  total: number;
  active: number;
  pinned: number;
  draft: number;
  archived: number;
}

export interface AppState {
  activeSurface: SurfaceId;
  selectedRecordId: string | null;
  records: NoteRecord[];
  storageStatus: StorageStatus;
  lastError: string | null;
  activePanel: ActivePanel;
  counts: RecordCounts;
  bootstrapped: boolean;
}

export interface AppActions {
  bootstrap: () => Promise<void>;
  setActiveSurface: (surface: SurfaceId) => void;
  selectRecord: (id: string | null) => void;
  setActivePanel: (panel: ActivePanel) => void;
  upsertRecord: (record: NoteRecord) => void;
  removeRecord: (id: string) => void;
  resetError: () => void;
  setError: (message: string) => void;
}

export interface AppContextValue {
  state: AppState;
  actions: AppActions;
}

// Test bridge: window.app exposes these for deterministic verification.
export interface TestBridge {
  activeSurface: SurfaceId;
  selectedRecordId: string | null;
  counts: RecordCounts;
  storageStatus: StorageStatus;
  lastError: string | null;
  activePanel: ActivePanel;
  records: NoteRecord[];
  actions: AppActions;
  ready: boolean;
}

declare global {
  interface Window {
    app?: TestBridge;
  }
}

export const STORAGE_KEY = 'focused-note-pin:v1';

export const INITIAL_SURFACE: SurfaceId = 'SURF_RECORD_OPERATIONS';

export const computeCounts = (records: ReadonlyArray<NoteRecord>): RecordCounts => {
  let active = 0;
  let pinned = 0;
  let draft = 0;
  let archived = 0;
  for (const record of records) {
    if (record.status === 'active') active += 1;
    else if (record.status === 'pinned') pinned += 1;
    else if (record.status === 'draft') draft += 1;
    else if (record.status === 'archived') archived += 1;
  }
  return { total: records.length, active, pinned, draft, archived };
};

export const isSurfaceId = (value: unknown): value is SurfaceId =>
  typeof value === 'string' && (SURFACE_IDS as readonly string[]).includes(value);

export const isRecordStatus = (value: unknown): value is RecordStatus =>
  typeof value === 'string' && (RECORD_STATUSES as readonly string[]).includes(value);

export const isNoteRecord = (value: unknown): value is NoteRecord => {
  if (!value || typeof value !== 'object') return false;
  const r = value as Record<string, unknown>;
  return (
    typeof r.id === 'string' &&
    typeof r.title === 'string' &&
    typeof r.content === 'string' &&
    isRecordStatus(r.status) &&
    typeof r.createdAt === 'string' &&
    typeof r.updatedAt === 'string'
  );
};
