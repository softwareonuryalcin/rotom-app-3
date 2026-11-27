import type { AppState, Trip } from './types'

const STORAGE_KEY = 'gezi-planlayici-state-v1'

const emptyTrip: Trip = {
  startDate: null,
  endDate: null,
  days: {},
  transport: [],
}

export const defaultState: AppState = {
  places: [],
  trip: emptyTrip,
  selectedCity: 'İstanbul',
}

export function loadState(): AppState {
  if (typeof window === 'undefined') return defaultState
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState
    const parsed = JSON.parse(raw) as Partial<AppState>
    return {
      places: Array.isArray(parsed.places) ? parsed.places : [],
      trip: {
        startDate: parsed.trip?.startDate ?? null,
        endDate: parsed.trip?.endDate ?? null,
        days: parsed.trip?.days ?? {},
        transport: Array.isArray(parsed.trip?.transport)
          ? parsed.trip.transport
          : [],
      },
      selectedCity: parsed.selectedCity ?? 'İstanbul',
    }
  } catch {
    return defaultState
  }
}

export function saveState(state: AppState): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    /* storage may be unavailable (private mode / quota) */
  }
}

export function createId(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36)
}
