// src/features/focused-note-pin/focused-note-pin.store.tsx
//
// Shared app shell state: active surface, selected record, storage status,
// last error, active panel, and item counts. Exposes stable action
// handlers so screen-owner stories can call into the shell without
// re-implementing navigation or persistence wiring.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from 'react';

import { cloneSeedRecords } from '../../__fixtures__/focused-note-pin.fixture';
import {
  computeCounts,
  INITIAL_SURFACE,
  isSurfaceId,
  type ActivePanel,
  type AppActions,
  type AppContextValue,
  type AppState,
  type NoteRecord,
  type SurfaceId,
} from './focused-note-pin.types';
import { focusedNotePinRepo } from './focused-note-pin.repo';

type Action =
  | { type: 'BOOTSTRAP_START' }
  | { type: 'BOOTSTRAP_SUCCESS'; records: NoteRecord[]; corrupted: boolean; errorMessage?: string }
  | { type: 'BOOTSTRAP_ERROR'; message: string }
  | { type: 'SET_SURFACE'; surface: SurfaceId }
  | { type: 'SELECT_RECORD'; id: string | null }
  | { type: 'SET_PANEL'; panel: ActivePanel }
  | { type: 'UPSERT_RECORD'; record: NoteRecord }
  | { type: 'REMOVE_RECORD'; id: string }
  | { type: 'SET_ERROR'; message: string }
  | { type: 'RESET_ERROR' };

const initialState: AppState = {
  activeSurface: INITIAL_SURFACE,
  selectedRecordId: null,
  records: cloneSeedRecords(),
  storageStatus: 'idle',
  lastError: null,
  activePanel: 'list',
  counts: { total: 0, active: 0, pinned: 0, draft: 0, archived: 0 },
  bootstrapped: false,
};

const recalc = (state: AppState, partial: Partial<AppState>): AppState => {
  const next: AppState = { ...state, ...partial };
  next.counts = computeCounts(next.records);
  return next;
};

const reducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'BOOTSTRAP_START':
      return recalc(state, { storageStatus: 'loading', lastError: null });
    case 'BOOTSTRAP_SUCCESS':
      return recalc(state, {
        records: action.records,
        storageStatus: 'ready',
        lastError: action.errorMessage ?? null,
        bootstrapped: true,
      });
    case 'BOOTSTRAP_ERROR':
      return recalc(state, {
        storageStatus: 'error',
        lastError: action.message,
        bootstrapped: true,
      });
    case 'SET_SURFACE':
      return recalc(state, { activeSurface: action.surface });
    case 'SELECT_RECORD':
      return recalc(state, { selectedRecordId: action.id });
    case 'SET_PANEL':
      return recalc(state, { activePanel: action.panel });
    case 'UPSERT_RECORD': {
      const index = state.records.findIndex((r) => r.id === action.record.id);
      const records = [...state.records];
      if (index >= 0) records[index] = action.record;
      else records.push(action.record);
      return recalc(state, { records });
    }
    case 'REMOVE_RECORD': {
      const records = state.records.filter((r) => r.id !== action.id);
      const selectedRecordId = state.selectedRecordId === action.id ? null : state.selectedRecordId;
      return recalc(state, { records, selectedRecordId });
    }
    case 'SET_ERROR':
      return recalc(state, { lastError: action.message });
    case 'RESET_ERROR':
      return recalc(state, { lastError: null });
    default:
      return state;
  }
};

const countsFor = (records: ReadonlyArray<NoteRecord>) => computeCounts(records);

interface StoreProviderProps {
  children?: ReactNode;
  windowTarget?: (state: AppState, actions: AppActions) => unknown;
}

const AppContext = createContext<AppContextValue | null>(null);

export const FocusedNotePinStoreProvider = ({ children, windowTarget }: StoreProviderProps) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const stateRef = useRef(state);
  stateRef.current = state;

  const bootstrap = useCallback(async () => {
    dispatch({ type: 'BOOTSTRAP_START' });
    try {
      const result = focusedNotePinRepo.load(cloneSeedRecords());
      if (result.corrupted) {
        dispatch({
          type: 'BOOTSTRAP_SUCCESS',
          records: result.records,
          corrupted: true,
          errorMessage: result.errorMessage,
        });
      } else {
        dispatch({
          type: 'BOOTSTRAP_SUCCESS',
          records: result.records,
          corrupted: false,
        });
      }
    } catch (err) {
      dispatch({ type: 'BOOTSTRAP_ERROR', message: (err as Error).message });
    }
  }, []);

  const setActiveSurface = useCallback((surface: SurfaceId) => {
    if (!isSurfaceId(surface)) return;
    dispatch({ type: 'SET_SURFACE', surface });
  }, []);

  const selectRecord = useCallback((id: string | null) => {
    dispatch({ type: 'SELECT_RECORD', id });
  }, []);

  const setActivePanel = useCallback((panel: ActivePanel) => {
    dispatch({ type: 'SET_PANEL', panel });
  }, []);

  const upsertRecord = useCallback((record: NoteRecord) => {
    dispatch({ type: 'UPSERT_RECORD', record });
  }, []);

  const removeRecord = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_RECORD', id });
  }, []);

  const resetError = useCallback(() => {
    dispatch({ type: 'RESET_ERROR' });
  }, []);

  const setError = useCallback((message: string) => {
    dispatch({ type: 'SET_ERROR', message });
  }, []);

  // Persist on records change once bootstrapped.
  useEffect(() => {
    if (!state.bootstrapped) return;
    if (state.storageStatus === 'loading') return;
    const result = focusedNotePinRepo.save(state.records);
    if (!result.ok) {
      dispatch({ type: 'SET_ERROR', message: result.errorMessage ?? 'Persist failed.' });
    }
  }, [state.records, state.bootstrapped, state.storageStatus]);

  // Bootstrap on mount.
  useEffect(() => {
    void bootstrap();
  }, [bootstrap]);

  const actions = useMemo<AppActions>(
    () => ({
      bootstrap,
      setActiveSurface,
      selectRecord,
      setActivePanel,
      upsertRecord,
      removeRecord,
      resetError,
      setError,
    }),
    [
      bootstrap,
      setActiveSurface,
      selectRecord,
      setActivePanel,
      upsertRecord,
      removeRecord,
      resetError,
      setError,
    ],
  );

  const value = useMemo<AppContextValue>(() => ({ state, actions }), [state, actions]);

  // Optional window sync (used by App shell to expose window.app).
  useEffect(() => {
    if (!windowTarget) return;
    windowTarget(value.state, value.actions);
  }, [windowTarget, value.state, value.actions]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useFocusedNotePinApp = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useFocusedNotePinApp must be used inside FocusedNotePinStoreProvider');
  }
  return ctx;
};

export const useFocusedNotePinState = (): AppState => useFocusedNotePinApp().state;

export const useFocusedNotePinActions = (): AppActions => useFocusedNotePinApp().actions;

export const selectRecordById = (records: ReadonlyArray<NoteRecord>, id: string | null) =>
  id ? records.find((r) => r.id === id) ?? null : null;

export const emptyCounts = (): AppState['counts'] =>
  countsFor([]);
