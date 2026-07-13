import {
  createContext,
  useEffect,
  useMemo,
  useReducer,
  type Dispatch,
  type PropsWithChildren,
} from 'react';
import type { TrackerState } from '../types/tracker';
import { toISODate } from '../utils/date';
import { createId } from '../utils/id';
import { loadTrackerState, saveTrackerState } from '../utils/storage';
import {
  trackerReducer,
  type TrackerAction,
} from './trackerReducer';

interface TrackerContextValue {
  state: TrackerState;
  dispatch: Dispatch<TrackerAction>;
}

export const TrackerContext = createContext<TrackerContextValue | null>(null);

function createInitialState(): TrackerState {
  const storedState = loadTrackerState();

  if (storedState) {
    return {
      ...storedState,
      selectedDate: storedState.selectedDate ?? toISODate(new Date()),
    };
  }

  const starterId = createId();

  return {
    activeTaskId: starterId,
    selectedDate: toISODate(new Date()),
    tasks: [
      {
        id: starterId,
        title: 'Изучение React',
        color: '#7c3aed',
        createdAt: new Date().toISOString(),
        records: {},
      },
    ],
  };
}

export function TrackerProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(
    trackerReducer,
    undefined,
    createInitialState,
  );

  useEffect(() => {
    saveTrackerState(state);
  }, [state]);

  const value = useMemo(
    () => ({
      state,
      dispatch,
    }),
    [state],
  );

  return (
    <TrackerContext.Provider value={value}>
      {children}
    </TrackerContext.Provider>
  );
}
