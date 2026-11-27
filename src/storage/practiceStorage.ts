import { PracticeStoreState } from '../types/practice';

export const DEFAULT_STORE_STATE: PracticeStoreState = {
  preferences: {
    selectedScale: 'Middle C (Default)',
    notationStyle: 'english',
    leftHanded: false,
    beatSoundEnabled: true,
    droneEnabled: false,
    loopCount: 1,
    hideInstructions: false,
    octaveAgnostic: false,
    toleranceCents: 35,
  },
  progress: {},
};

const STORAGE_KEY = 'bansuri_practice_cleanroom_v1';

let memoryStore: PracticeStoreState = structuredClone(DEFAULT_STORE_STATE);

export function loadPracticeStore(): PracticeStoreState {
  try {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis && globalThis.localStorage) {
      const raw = globalThis.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PracticeStoreState>;
        memoryStore = {
          preferences: { ...DEFAULT_STORE_STATE.preferences, ...(parsed.preferences ?? {}) },
          progress: { ...(parsed.progress ?? {}) },
        };
        return memoryStore;
      }
    }
  } catch {
    // Fallback cleanly to in-memory store
  }
  return memoryStore;
}

export function savePracticeStore(next: PracticeStoreState): void {
  memoryStore = next;
  try {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis && globalThis.localStorage) {
      globalThis.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }
  } catch {
    // Ignore storage quota/availability errors on native without AsyncStorage
  }
}
