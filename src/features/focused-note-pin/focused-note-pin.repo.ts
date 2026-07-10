// src/features/focused-note-pin/focused-note-pin.repo.ts
//
// Persistence adapter for NoteRecord data. Uses localStorage when available
// (browser) and falls back to an in-memory map for non-DOM environments
// (SSR, tests, jsdom runs). Corrupted payloads are surfaced to callers so
// the store can offer recoverable feedback per the persistence contract.

import {
  STORAGE_KEY,
  computeCounts,
  isNoteRecord,
  type NoteRecord,
} from './focused-note-pin.types';

export interface RepoLoadResult {
  records: NoteRecord[];
  source: 'storage' | 'seed' | 'memory' | 'empty';
  corrupted: boolean;
  errorMessage?: string;
}

export interface RepoSaveResult {
  ok: boolean;
  errorMessage?: string;
}

const memoryStore = new Map<string, string>();

const hasLocalStorage = (): boolean => {
  try {
    return (
      typeof globalThis !== 'undefined' &&
      typeof (globalThis as { localStorage?: Storage }).localStorage !== 'undefined'
    );
  } catch {
    return false;
  }
};

const safeGetItem = (key: string): string | null => {
  if (hasLocalStorage()) {
    try {
      return globalThis.localStorage.getItem(key);
    } catch {
      return null;
    }
  }
  return memoryStore.has(key) ? memoryStore.get(key)! : null;
};

const safeSetItem = (key: string, value: string): boolean => {
  if (hasLocalStorage()) {
    try {
      globalThis.localStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  }
  memoryStore.set(key, value);
  return true;
};

const safeRemoveItem = (key: string): void => {
  if (hasLocalStorage()) {
    try {
      globalThis.localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
  }
  memoryStore.delete(key);
};

const parseRecords = (raw: string): NoteRecord[] | null => {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!Array.isArray(parsed)) return null;
  const records: NoteRecord[] = [];
  for (const candidate of parsed) {
    if (isNoteRecord(candidate)) {
      records.push({ ...candidate });
    } else {
      return null;
    }
  }
  return records;
};

export const loadRecords = (
  seed: ReadonlyArray<NoteRecord>,
): RepoLoadResult => {
  const raw = safeGetItem(STORAGE_KEY);
  if (raw === null) {
    return {
      records: seed.map((r) => ({ ...r })),
      source: hasLocalStorage() ? 'seed' : 'memory',
      corrupted: false,
    };
  }
  const parsed = parseRecords(raw);
  if (parsed === null) {
    return {
      records: seed.map((r) => ({ ...r })),
      source: 'seed',
      corrupted: true,
      errorMessage:
        'Persisted records were unreadable; falling back to seed data so the workspace stays usable.',
    };
  }
  return {
    records: parsed,
    source: 'storage',
    corrupted: false,
  };
};

export const saveRecords = (records: ReadonlyArray<NoteRecord>): RepoSaveResult => {
  try {
    const ok = safeSetItem(STORAGE_KEY, JSON.stringify(records));
    if (!ok) {
      return { ok: false, errorMessage: 'Could not write to local storage.' };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, errorMessage: (err as Error).message };
  }
};

export const clearRecords = (): void => {
  safeRemoveItem(STORAGE_KEY);
};

export const summarizeRecords = (records: ReadonlyArray<NoteRecord>) => computeCounts(records);

export const focusedNotePinRepo = {
  load: loadRecords,
  save: saveRecords,
  clear: clearRecords,
  summarize: summarizeRecords,
};

export default focusedNotePinRepo;
