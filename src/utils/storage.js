const STORAGE_KEY = 'mbeccul_data';
const STATE_VERSION = 3; // bump this whenever seed structure changes

export function loadState() {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    if (!s) return null;
    const parsed = JSON.parse(s);
    // If state is from an old version (missing branches/users), discard it
    if (
      parsed.__version !== STATE_VERSION ||
      !Array.isArray(parsed.branches) ||
      !Array.isArray(parsed.users)
    ) {
      console.info('Stale localStorage detected — resetting to seed data.');
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, __version: STATE_VERSION }));
  } catch (err) {
    console.error('Could not save state:', err);
  }
}

export function clearState() {
  localStorage.removeItem(STORAGE_KEY);
}
