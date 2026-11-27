import { useEffect, useMemo, useState } from 'react'
import './App.css'
import MapView from './components/MapView'
import PlaceForm from './components/PlaceForm'
import PlaceList from './components/PlaceList'
import TripPlanner from './components/TripPlanner'
import type { AppState, Place, PlannedVisit } from './types'
import { PRIORITY_META } from './types'
import { createId, loadState, saveState } from './storage'

interface LatLng {
  lat: number
  lng: number
}

function App() {
  const [state, setState] = useState<AppState>(() => loadState())
  const [draft, setDraft] = useState<LatLng | null>(null)

  useEffect(() => {
    saveState(state)
  }, [state])

  const { places, trip } = state

  const scheduledCount = useMemo(() => {
    const counts: Record<string, number> = {}
    for (const visits of Object.values(trip.days)) {
      for (const visit of visits) {
        counts[visit.placeId] = (counts[visit.placeId] ?? 0) + 1
      }
    }
    return counts
  }, [trip.days])

  function addPlace(data: Omit<Place, 'id'>) {
    setState((prev) => ({
      ...prev,
      places: [...prev.places, { ...data, id: createId() }],
    }))
  }

  function removePlace(id: string) {
    setState((prev) => {
      const days: Record<string, PlannedVisit[]> = {}
      for (const [dayKey, visits] of Object.entries(prev.trip.days)) {
        days[dayKey] = visits.filter((v) => v.placeId !== id)
      }
      return {
        places: prev.places.filter((p) => p.id !== id),
        trip: { ...prev.trip, days },
      }
    })
  }

  function setDates(startDate: string | null, endDate: string | null) {
    setState((prev) => ({ ...prev, trip: { ...prev.trip, startDate, endDate } }))
  }

  function addVisit(dayKey: string, placeId: string) {
    setState((prev) => {
      const current = prev.trip.days[dayKey] ?? []
      return {
        ...prev,
        trip: {
          ...prev.trip,
          days: {
            ...prev.trip.days,
            [dayKey]: [...current, { id: createId(), placeId }],
          },
        },
      }
    })
  }

  function removeVisit(dayKey: string, visitId: string) {
    setState((prev) => ({
      ...prev,
      trip: {
        ...prev.trip,
        days: {
          ...prev.trip.days,
          [dayKey]: (prev.trip.days[dayKey] ?? []).filter(
            (v) => v.id !== visitId,
          ),
        },
      },
    }))
  }

  function moveVisit(dayKey: string, visitId: string, direction: -1 | 1) {
    setState((prev) => {
      const visits = [...(prev.trip.days[dayKey] ?? [])]
      const index = visits.findIndex((v) => v.id === visitId)
      const target = index + direction
      if (index === -1 || target < 0 || target >= visits.length) return prev
      ;[visits[index], visits[target]] = [visits[target], visits[index]]
      return {
        ...prev,
        trip: { ...prev.trip, days: { ...prev.trip.days, [dayKey]: visits } },
      }
    })
  }

  function sortDayByPriority(dayKey: string) {
    setState((prev) => {
      const placeById: Record<string, Place> = {}
      for (const p of prev.places) placeById[p.id] = p
      const visits = [...(prev.trip.days[dayKey] ?? [])].sort((a, b) => {
        const pa = placeById[a.placeId]
        const pb = placeById[b.placeId]
        if (!pa || !pb) return 0
        return PRIORITY_META[pa.priority].order - PRIORITY_META[pb.priority].order
      })
      return {
        ...prev,
        trip: { ...prev.trip, days: { ...prev.trip.days, [dayKey]: visits } },
      }
    })
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950">
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
            🗺️ Gezi Planlayıcı
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Gezi yerlerini haritada işaretle, tatil tarihlerini seç ve günlük
            planını önceliğe göre oluştur.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <h2 className="mb-3 text-lg font-semibold text-slate-900 dark:text-slate-100">
              Harita
            </h2>
            <MapView places={places} draft={draft} onPick={setDraft} />
          </section>

          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <h2 className="mb-3 text-lg font-semibold text-slate-900 dark:text-slate-100">
              Gezi yeri ekle
            </h2>
            <PlaceForm draft={draft} onDraftChange={setDraft} onAdd={addPlace} />
          </section>
        </div>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <h2 className="mb-3 text-lg font-semibold text-slate-900 dark:text-slate-100">
            Gezi yerlerim
          </h2>
          <PlaceList
            places={places}
            scheduledCount={scheduledCount}
            onRemove={removePlace}
          />
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <h2 className="mb-3 text-lg font-semibold text-slate-900 dark:text-slate-100">
            Tatil planı
          </h2>
          <TripPlanner
            trip={trip}
            places={places}
            onDatesChange={setDates}
            onAddVisit={addVisit}
            onRemoveVisit={removeVisit}
            onMoveVisit={moveVisit}
            onSortDayByPriority={sortDayByPriority}
          />
        </section>
      </main>
    </div>
  )
}

export default App
