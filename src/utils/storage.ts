import type { TrackerState } from '../types/tracker';

const STORAGE_KEY = 'taskflow-tracker-v1';

export function loadTrackerState(): TrackerState | null {
  try {
    const rawValue = localStorage.getItem(STORAGE_KEY);

    if (!rawValue) {
      return null;
    }

    return JSON.parse(rawValue) as TrackerState;
  } catch {
    return null;
  }
}

export function saveTrackerState(state: TrackerState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Приложение продолжит работать в памяти, даже если storage недоступен.
  }
}
