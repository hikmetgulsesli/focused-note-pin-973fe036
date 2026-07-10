// src/features/focused-note-pin/focused-note-pin.store.test.tsx
//
// Unit tests for the app shell store. Verifies the bootstrap transition,
// surface routing, record selection, counts, persistence integration, and
// error surface.

import { act, render, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import {
  FocusedNotePinStoreProvider,
  useFocusedNotePinApp,
  useFocusedNotePinState,
} from './focused-note-pin.store';
import { STORAGE_KEY } from './focused-note-pin.types';
import { buildBridge } from '../../test/bridge';

const WindowSync = () => {
  const { state, actions } = useFocusedNotePinApp();
  if (typeof window !== 'undefined') {
    window.app = buildBridge(state, actions);
  }
  return null;
};

const Probe = () => {
  const { state, actions } = useFocusedNotePinApp();
  return (
    <div
      data-testid="probe"
      data-active-surface={state.activeSurface}
      data-selected={state.selectedRecordId ?? ''}
      data-storage-status={state.storageStatus}
      data-bootstrapped={state.bootstrapped ? 'yes' : 'no'}
      data-active-panel={state.activePanel}
      data-count-total={state.counts.total}
      data-count-active={state.counts.active}
      data-count-pinned={state.counts.pinned}
      data-count-draft={state.counts.draft}
      data-count-archived={state.counts.archived}
      data-last-error={state.lastError ?? ''}
    >
      <button type="button" onClick={() => actions.setActiveSurface('SURF_INSIGHTS')}>
        go-insights
      </button>
      <button type="button" onClick={() => actions.setActivePanel('preview')}>
        go-preview
      </button>
      <button type="button" onClick={() => actions.selectRecord('note-meeting-summary')}>
        select-summary
      </button>
      <button type="button" onClick={() => actions.setError('boom')}>
        set-error
      </button>
      <button type="button" onClick={() => actions.resetError()}>
        reset-error
      </button>
    </div>
  );
};

const Counts = () => {
  const state = useFocusedNotePinState();
  return <span data-testid="counts">{JSON.stringify(state.counts)}</span>;
};

const renderProvider = (ui: React.ReactNode = null) =>
  render(
    <FocusedNotePinStoreProvider>
      <WindowSync />
      <Probe />
      {ui}
      <Counts />
    </FocusedNotePinStoreProvider>,
  );

describe('FocusedNotePinStoreProvider', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    window.localStorage.clear();
  });

  it('bootstraps into the ready state with seed records', async () => {
    const { getByTestId } = renderProvider();
    await waitFor(() => {
      expect(getByTestId('probe').getAttribute('data-bootstrapped')).toBe('yes');
    });
    expect(getByTestId('probe').getAttribute('data-storage-status')).toBe('ready');
    expect(getByTestId('probe').getAttribute('data-active-surface')).toBe('SURF_RECORD_OPERATIONS');
    expect(getByTestId('probe').getAttribute('data-active-panel')).toBe('list');
    expect(getByTestId('probe').getAttribute('data-count-total')).toBe('5');
    expect(getByTestId('probe').getAttribute('data-count-pinned')).toBe('1');
    expect(getByTestId('probe').getAttribute('data-count-active')).toBe('2');
    expect(getByTestId('probe').getAttribute('data-count-draft')).toBe('1');
    expect(getByTestId('probe').getAttribute('data-count-archived')).toBe('1');
  });

  it('exposes window.app with the test bridge shape', async () => {
    renderProvider();
    await waitFor(() => {
      expect(window.app).toBeDefined();
      expect(window.app?.ready).toBe(true);
    });
    expect(window.app?.activeSurface).toBe('SURF_RECORD_OPERATIONS');
    expect(window.app?.counts.total).toBe(5);
    expect(window.app?.records).toHaveLength(5);
  });

  it('routes the active surface on demand', async () => {
    renderProvider();
    await waitFor(() => {
      expect(window.app?.ready).toBe(true);
    });
    act(() => {
      window.app?.actions.setActiveSurface('SURF_INSIGHTS');
    });
    expect(window.app?.activeSurface).toBe('SURF_INSIGHTS');
  });

  it('selects records and updates the active panel', async () => {
    renderProvider();
    await waitFor(() => {
      expect(window.app?.ready).toBe(true);
    });
    act(() => {
      window.app?.actions.selectRecord('note-meeting-summary');
      window.app?.actions.setActivePanel('preview');
    });
    expect(window.app?.selectedRecordId).toBe('note-meeting-summary');
    expect(window.app?.activePanel).toBe('preview');
  });

  it('surfaces errors and resets them', async () => {
    renderProvider();
    await waitFor(() => {
      expect(window.app?.ready).toBe(true);
    });
    act(() => {
      window.app?.actions.setError('boom');
    });
    expect(window.app?.lastError).toBe('boom');
    act(() => {
      window.app?.actions.resetError();
    });
    expect(window.app?.lastError).toBeNull();
  });

  it('persists records to localStorage after bootstrap', async () => {
    renderProvider();
    await waitFor(() => {
      expect(window.app?.ready).toBe(true);
    });
    const stored = window.localStorage.getItem(STORAGE_KEY);
    expect(stored).toBeTruthy();
    const parsed = JSON.parse(stored ?? '[]');
    expect(Array.isArray(parsed)).toBe(true);
    expect(parsed).toHaveLength(5);
  });

  it('recovers from corrupted storage with an error message', async () => {
    window.localStorage.setItem(STORAGE_KEY, '{not-json');
    const { getByTestId } = renderProvider();
    await waitFor(() => {
      expect(getByTestId('probe').getAttribute('data-bootstrapped')).toBe('yes');
    });
    expect(getByTestId('probe').getAttribute('data-storage-status')).toBe('ready');
    expect(getByTestId('probe').getAttribute('data-last-error')).toContain('unreadable');
  });

  it('recomputes counts after upsert and remove actions', async () => {
    renderProvider();
    await waitFor(() => {
      expect(window.app?.ready).toBe(true);
    });
    act(() => {
      window.app?.actions.upsertRecord({
        id: 'note-new',
        title: 'New note',
        content: 'body',
        status: 'active',
        createdAt: '2026-06-30T00:00:00.000Z',
        updatedAt: '2026-06-30T00:00:00.000Z',
      });
    });
    expect(window.app?.counts.total).toBe(6);
    expect(window.app?.counts.active).toBe(3);
    act(() => {
      window.app?.actions.removeRecord('note-archive-onboarding');
    });
    expect(window.app?.counts.total).toBe(5);
    expect(window.app?.counts.archived).toBe(0);
  });
});
