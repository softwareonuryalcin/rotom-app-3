export type Priority = 'high' | 'medium' | 'low'

export type TransportMode = 'train' | 'bus' | 'walk' | 'bike'

export interface Place {
  id: string
  name: string
  description: string
  lat: number
  lng: number
  priority: Priority
  city?: string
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
  transport: TransportMode[]
}

export interface AppState {
  places: Place[]
  trip: Trip
  selectedCity: string
}

export const PRIORITY_META: Record<
  Priority,
  { label: string; order: number; badge: string; dot: string }
> = {
  high: {
    label: 'Yüksek',
    order: 0,
    badge: 'bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-200',
    dot: '#b91c1c',
  },
  medium: {
    label: 'Orta',
    order: 1,
    badge: 'bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-200',
    dot: '#b45309',
  },
  low: {
    label: 'Düşük',
    order: 2,
    badge: 'bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-200',
    dot: '#15803d',
  },
}

export const TRANSPORT_META: Record<
  TransportMode,
  { label: string; icon: string }
> = {
  train: { label: 'Tren', icon: '🚆' },
  bus: { label: 'Taşıt', icon: '🚌' },
  walk: { label: 'Yaya', icon: '🚶' },
  bike: { label: 'Bisiklet yolu', icon: '🚴' },
}
