// src/test/bridge.ts
//
// Test bridge for the Focused Note Pin app shell. Installs a deterministic
// window.app handle that tests (and runtime evidence flows) can read to
// inspect active surface, selected record, counts, storage status, last
// error, active panel, and the records list.
//
// This file is intentionally .ts (not .tsx) to keep the public helper API
// dependency-free for non-React test consumers. The renderShell helper uses
// React.createElement so it works without JSX syntax.

import { createElement, type ReactNode } from 'react';
import { render } from '@testing-library/react';

import {
  FocusedNotePinStoreProvider,
  useFocusedNotePinApp,
} from '../features/focused-note-pin/focused-note-pin.store';
import type {
  AppActions,
  AppState,
  TestBridge,
} from '../features/focused-note-pin/focused-note-pin.types';

export const buildBridge = (state: AppState, actions: AppActions): TestBridge => ({
  activeSurface: state.activeSurface,
  selectedRecordId: state.selectedRecordId,
  counts: state.counts,
  storageStatus: state.storageStatus,
  lastError: state.lastError,
  activePanel: state.activePanel,
  records: state.records,
  actions,
  ready: state.bootstrapped && state.storageStatus !== 'loading',
});

const ShellBootstrapProbe = () => {
  const { state, actions } = useFocusedNotePinApp();
  // Sync state to window.app for every render so test reads are stable.
  if (typeof window !== 'undefined') {
    window.app = buildBridge(state, actions);
  }
  return null;
};

export interface RenderShellOptions {
  windowTarget?: (state: AppState, actions: AppActions) => unknown;
}

export const renderShell = (ui: ReactNode, options: RenderShellOptions = {}) => {
  if (typeof window !== 'undefined') {
    window.app = undefined;
  }
  const tree = createElement(
    FocusedNotePinStoreProvider,
    options.windowTarget ? { windowTarget: options.windowTarget } : {},
    createElement(ShellBootstrapProbe),
    ui,
  );
  const result = render(tree);
  return result;
};

export const getApp = (): TestBridge | undefined => {
  if (typeof window === 'undefined') return undefined;
  return window.app;
};

export const awaitAppReady = async (timeoutMs = 1000): Promise<TestBridge> => {
  const start = Date.now();
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const app = getApp();
    if (app && app.ready) return app;
    if (Date.now() - start > timeoutMs) {
      throw new Error(`Timed out waiting for window.app to be ready (${timeoutMs}ms).`);
    }
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
};

export const resetAppBridge = () => {
  if (typeof window !== 'undefined') {
    window.app = undefined;
  }
};
