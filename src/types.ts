export type Priority = 'high' | 'medium' | 'low'

export interface Place {
  id: string
  name: string
  description: string
  lat: number
  lng: number
  priority: Priority
}

/** A single scheduled visit of a place on a given day. */
export interface PlannedVisit {
  id: string
  placeId: string
}

export interface Trip {
  startDate: string | null
  endDate: string | null
  /** Map of day key (YYYY-MM-DD) to the ordered list of planned visits. */
  days: Record<string, PlannedVisit[]>
}

export interface AppState {
  places: Place[]
  trip: Trip
}

export const PRIORITY_META: Record<
  Priority,
  { label: string; order: number; badge: string; dot: string }
> = {
  high: {
    label: 'Yüksek',
    order: 0,
    badge: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300',
    dot: '#ef4444',
  },
  medium: {
    label: 'Orta',
    order: 1,
    badge:
      'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
    dot: '#f59e0b',
  },
  low: {
    label: 'Düşük',
    order: 2,
    badge:
      'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
    dot: '#10b981',
  },
}
