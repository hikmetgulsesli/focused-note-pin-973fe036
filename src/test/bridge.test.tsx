// src/test/bridge.test.tsx
//
// Unit tests for the test bridge: renderShell wires window.app, awaitAppReady
// resolves when bootstrapping completes, and resetAppBridge clears state.

import { act } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import {
  awaitAppReady,
  renderShell,
  resetAppBridge,
} from './bridge';
import { STORAGE_KEY } from '../features/focused-note-pin/focused-note-pin.types';

const SurfaceProbe = () => (
  <div data-testid="bridge-probe">
    <span data-testid="surface">{window.app?.activeSurface ?? 'none'}</span>
    <span data-testid="ready">{window.app?.ready ? 'yes' : 'no'}</span>
    <span data-testid="count-total">{window.app?.counts.total ?? 0}</span>
  </div>
);

describe('test/bridge', () => {
  afterEach(() => {
    resetAppBridge();
    window.localStorage.clear();
  });

  it('mounts the store and exposes window.app', async () => {
    const view = renderShell(<SurfaceProbe />);
    const app = await awaitAppReady();
    expect(app.activeSurface).toBe('SURF_RECORD_OPERATIONS');
    expect(app.counts.total).toBeGreaterThan(0);
    expect(app.records.length).toBeGreaterThan(0);
    expect(view.container.querySelector('[data-testid="bridge-probe"]')).toBeTruthy();
  });

  it('rebuilds the bridge when the store mutates', async () => {
    renderShell(<SurfaceProbe />);
    const app = await awaitAppReady();
    act(() => {
      app.actions.setActiveSurface('SURF_INSIGHTS');
    });
    expect(window.app?.activeSurface).toBe('SURF_INSIGHTS');
  });

  it('persists records through the bridge', async () => {
    renderShell(<SurfaceProbe />);
    const app = await awaitAppReady();
    const stored = window.localStorage.getItem(STORAGE_KEY);
    expect(stored).toBeTruthy();
    expect(app.records.length).toBeGreaterThan(0);
  });

  it('clears window.app on reset', async () => {
    renderShell(<SurfaceProbe />);
    await awaitAppReady();
    expect(window.app).toBeDefined();
    resetAppBridge();
    expect(window.app).toBeUndefined();
  });
});
