import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Polyfill window.localStorage for jsdom environments that don't expose it
// (e.g. recent Node + Vitest 2.x combos). The shim only runs when the
// browser-style storage is missing, so it does not override real storage.
type LocalStorageLike = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
  clear(): void;
  key(index: number): string | null;
  readonly length: number;
};

const createMemoryLocalStorage = (): LocalStorageLike => {
  const store = new Map<string, string>();
  return {
    getItem: (key) => (store.has(key) ? store.get(key)! : null),
    setItem: (key, value) => {
      store.set(String(key), String(value));
    },
    removeItem: (key) => {
      store.delete(key);
    },
    clear: () => {
      store.clear();
    },
    key: (index) => Array.from(store.keys())[index] ?? null,
    get length() {
      return store.size;
    },
  };
};

if (typeof window !== 'undefined' && !window.localStorage) {
  try {
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      writable: true,
      value: createMemoryLocalStorage(),
    });
  } catch {
    // ignore: jsdom sometimes refuses to redefine; tests relying on direct
    // localStorage access will then opt into the in-memory repo fallback.
  }
}

const rafHandles = new Set<number>();
const intervalHandles = new Set<ReturnType<typeof globalThis.setInterval>>();
const timeoutHandles = new Set<ReturnType<typeof globalThis.setTimeout>>();
const realRequestAnimationFrame = globalThis.requestAnimationFrame;
const realCancelAnimationFrame = globalThis.cancelAnimationFrame;
const realSetInterval = globalThis.setInterval;
const realClearInterval = globalThis.clearInterval;
const realSetTimeout = globalThis.setTimeout;
const realClearTimeout = globalThis.clearTimeout;

globalThis.requestAnimationFrame = ((callback: FrameRequestCallback) => {
  const handle = (realRequestAnimationFrame
    ? realRequestAnimationFrame(callback)
    : globalThis.setTimeout(() => callback(Date.now()), 16)) as number;
  rafHandles.add(handle);
  return handle;
}) as typeof requestAnimationFrame;

globalThis.cancelAnimationFrame = ((handle: number) => {
  rafHandles.delete(handle);
  if (realCancelAnimationFrame) realCancelAnimationFrame(handle);
  else globalThis.clearTimeout(handle);
}) as typeof cancelAnimationFrame;

globalThis.setInterval = ((handler: TimerHandler, timeout?: number, ...args: any[]) => {
  const handle = realSetInterval(handler, timeout, ...args);
  intervalHandles.add(handle);
  return handle;
}) as typeof setInterval;

globalThis.clearInterval = ((handle: ReturnType<typeof setInterval>) => {
  intervalHandles.delete(handle);
  realClearInterval(handle);
}) as typeof clearInterval;

globalThis.setTimeout = ((handler: TimerHandler, timeout?: number, ...args: any[]) => {
  const handle = realSetTimeout(handler, timeout, ...args);
  timeoutHandles.add(handle);
  return handle;
}) as typeof setTimeout;

globalThis.clearTimeout = ((handle: ReturnType<typeof setTimeout>) => {
  timeoutHandles.delete(handle);
  realClearTimeout(handle);
}) as typeof clearTimeout;

afterEach(() => {
  cleanup();
  for (const handle of Array.from(rafHandles)) {
    globalThis.cancelAnimationFrame(handle);
  }
  rafHandles.clear();
  for (const handle of Array.from(intervalHandles)) {
    globalThis.clearInterval(handle);
  }
  intervalHandles.clear();
  for (const handle of Array.from(timeoutHandles)) {
    globalThis.clearTimeout(handle);
  }
  timeoutHandles.clear();
});
