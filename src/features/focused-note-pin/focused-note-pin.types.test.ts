// src/features/focused-note-pin/focused-note-pin.types.test.ts
//
// Unit tests for the shared app-shell types and helpers. Focuses on
// type guards and counts helper so the store/UI can rely on them.

import { describe, expect, it } from 'vitest';

import {
  computeCounts,
  isNoteRecord,
  isRecordStatus,
  isSurfaceId,
  type NoteRecord,
} from './focused-note-pin.types';

const baseRecord: NoteRecord = {
  id: 'r1',
  title: 't',
  content: 'c',
  status: 'active',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

describe('focused-note-pin.types', () => {
  it('recognizes valid surface ids', () => {
    expect(isSurfaceId('SURF_RECORD_OPERATIONS')).toBe(true);
    expect(isSurfaceId('SURF_RECORD_EDITOR')).toBe(true);
    expect(isSurfaceId('SURF_INSIGHTS')).toBe(true);
    expect(isSurfaceId('SURF_UNKNOWN')).toBe(false);
    expect(isSurfaceId(null)).toBe(false);
  });

  it('recognizes valid record statuses', () => {
    expect(isRecordStatus('active')).toBe(true);
    expect(isRecordStatus('pinned')).toBe(true);
    expect(isRecordStatus('draft')).toBe(true);
    expect(isRecordStatus('archived')).toBe(true);
    expect(isRecordStatus('bogus')).toBe(false);
  });

  it('validates note records', () => {
    expect(isNoteRecord(baseRecord)).toBe(true);
    expect(isNoteRecord({ ...baseRecord, id: 1 })).toBe(false);
    expect(isNoteRecord({ ...baseRecord, status: 'weird' })).toBe(false);
    expect(isNoteRecord({ ...baseRecord, createdAt: 123 })).toBe(false);
    expect(isNoteRecord(null)).toBe(false);
    expect(isNoteRecord('string')).toBe(false);
  });

  it('computes counts across statuses', () => {
    const counts = computeCounts([
      { ...baseRecord, id: 'a', status: 'active' },
      { ...baseRecord, id: 'b', status: 'pinned' },
      { ...baseRecord, id: 'c', status: 'draft' },
      { ...baseRecord, id: 'd', status: 'archived' },
      { ...baseRecord, id: 'e', status: 'active' },
    ]);
    expect(counts).toEqual({ total: 5, active: 2, pinned: 1, draft: 1, archived: 1 });
  });
});
