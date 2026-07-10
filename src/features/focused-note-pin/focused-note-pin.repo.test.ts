// src/features/focused-note-pin/focused-note-pin.repo.test.ts
//
// Unit tests for the persistence adapter. Covers storage, seed, and
// recovery paths so the store can rely on a stable persistence contract.

import { beforeEach, describe, expect, it } from 'vitest';

import { STORAGE_KEY, type NoteRecord } from './focused-note-pin.types';
import { loadRecords, saveRecords, clearRecords, summarizeRecords } from './focused-note-pin.repo';
import { SEED_NOTE_RECORDS } from '../../__fixtures__/focused-note-pin.fixture';

const sampleRecord: NoteRecord = {
  id: 'note-sample',
  title: 'Sample',
  content: 'Body',
  status: 'active',
  createdAt: '2026-06-30T00:00:00.000Z',
  updatedAt: '2026-06-30T00:00:00.000Z',
};

describe('focused-note-pin.repo', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('returns the seed when storage is empty', () => {
    const result = loadRecords(SEED_NOTE_RECORDS);
    expect(result.source).toBe('seed');
    expect(result.records).toHaveLength(SEED_NOTE_RECORDS.length);
    expect(result.corrupted).toBe(false);
  });

  it('returns the stored records when present', () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([sampleRecord]));
    const result = loadRecords(SEED_NOTE_RECORDS);
    expect(result.source).toBe('storage');
    expect(result.records).toHaveLength(1);
    expect(result.records[0].id).toBe('note-sample');
    expect(result.corrupted).toBe(false);
  });

  it('falls back to seed with a corrupted flag for unparseable payloads', () => {
    window.localStorage.setItem(STORAGE_KEY, '{not-valid-json');
    const result = loadRecords(SEED_NOTE_RECORDS);
    expect(result.source).toBe('seed');
    expect(result.corrupted).toBe(true);
    expect(result.errorMessage).toContain('unreadable');
    expect(result.records).toHaveLength(SEED_NOTE_RECORDS.length);
  });

  it('flags corrupted payloads whose entries fail validation', () => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([{ id: 1, title: 'wrong shape' }]),
    );
    const result = loadRecords(SEED_NOTE_RECORDS);
    expect(result.corrupted).toBe(true);
    expect(result.records).toHaveLength(SEED_NOTE_RECORDS.length);
  });

  it('round-trips save then load', () => {
    const save = saveRecords([sampleRecord]);
    expect(save.ok).toBe(true);
    const result = loadRecords(SEED_NOTE_RECORDS);
    expect(result.records).toHaveLength(1);
    expect(result.records[0].id).toBe('note-sample');
  });

  it('clears persisted state', () => {
    saveRecords([sampleRecord]);
    clearRecords();
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it('summarizes records using the shared counts helper', () => {
    const counts = summarizeRecords([
      { ...sampleRecord, status: 'active' },
      { ...sampleRecord, id: 'b', status: 'pinned' },
      { ...sampleRecord, id: 'c', status: 'draft' },
    ]);
    expect(counts).toEqual({ total: 3, active: 1, pinned: 1, draft: 1, archived: 0 });
  });
});
