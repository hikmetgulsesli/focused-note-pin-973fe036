// src/__fixtures__/focused-note-pin.fixture.ts
//
// Deterministic seed data used for first-run state, recovery, and test
// snapshots. Values are stable so window.app snapshots remain reproducible.

import type { NoteRecord } from '../features/focused-note-pin/focused-note-pin.types';

export const SEED_NOTE_RECORDS: ReadonlyArray<NoteRecord> = [
  {
    id: 'note-research-goals',
    title: 'Quarterly research goals',
    content:
      'Outline the three primary research goals for the quarter, including the literature review milestones and the data-collection plan.',
    status: 'pinned',
    category: 'Planning',
    createdAt: '2026-06-02T09:00:00.000Z',
    updatedAt: '2026-06-12T14:24:00.000Z',
  },
  {
    id: 'note-meeting-summary',
    title: 'Weekly team sync recap',
    content:
      'Decisions, blockers, and follow-ups from the weekly team sync. Pinned for the product review meeting.',
    status: 'active',
    category: 'Meetings',
    createdAt: '2026-06-08T15:30:00.000Z',
    updatedAt: '2026-06-09T08:12:00.000Z',
  },
  {
    id: 'note-customer-feedback',
    title: 'Customer feedback digest',
    content:
      'Curated customer feedback with the highest signal for the product team. Cross-references Insights view.',
    status: 'active',
    category: 'Research',
    createdAt: '2026-06-10T11:42:00.000Z',
    updatedAt: '2026-06-11T16:05:00.000Z',
  },
  {
    id: 'note-incident-followup',
    title: 'Incident follow-up notes',
    content:
      'Draft incident postmortem notes that still need the timeline section filled in by the on-call engineer.',
    status: 'draft',
    category: 'Operations',
    createdAt: '2026-06-11T19:14:00.000Z',
    updatedAt: '2026-06-12T07:55:00.000Z',
  },
  {
    id: 'note-archive-onboarding',
    title: 'Onboarding checklist (archived)',
    content:
      'Previous onboarding checklist that has been replaced by the new workspace template.',
    status: 'archived',
    category: 'Operations',
    createdAt: '2026-05-12T10:00:00.000Z',
    updatedAt: '2026-05-30T12:00:00.000Z',
  },
];

export const cloneSeedRecords = (): NoteRecord[] =>
  SEED_NOTE_RECORDS.map((record) => ({ ...record }));
