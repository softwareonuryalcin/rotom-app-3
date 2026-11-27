import { useMemo } from 'react'
import type { Place, PlannedVisit, Trip } from '../types'
import { PRIORITY_META } from '../types'
import { formatDayLabel, getDayKeys } from '../dateUtils'

interface TripPlannerProps {
  trip: Trip
  places: Place[]
  onDatesChange: (startDate: string | null, endDate: string | null) => void
  onAddVisit: (dayKey: string, placeId: string) => void
  onRemoveVisit: (dayKey: string, visitId: string) => void
  onMoveVisit: (dayKey: string, visitId: string, direction: -1 | 1) => void
  onSortDayByPriority: (dayKey: string) => void
}

export default function TripPlanner({
  trip,
  places,
  onDatesChange,
  onAddVisit,
  onRemoveVisit,
  onMoveVisit,
  onSortDayByPriority,
}: TripPlannerProps) {
  const dayKeys = useMemo(
    () => getDayKeys(trip.startDate, trip.endDate),
    [trip.startDate, trip.endDate],
  )
  const placeById = useMemo(() => {
    const map: Record<string, Place> = {}
    for (const p of places) map[p.id] = p
    return map
  }, [places])

  const inputClass =
    'rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500'

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Başlangıç tarihi
          </label>
          <input
            type="date"
            className={inputClass}
            value={trip.startDate ?? ''}
            max={trip.endDate ?? undefined}
            onChange={(e) =>
              onDatesChange(e.target.value || null, trip.endDate)
            }
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Bitiş tarihi
          </label>
          <input
            type="date"
            className={inputClass}
            value={trip.endDate ?? ''}
            min={trip.startDate ?? undefined}
            onChange={(e) =>
              onDatesChange(trip.startDate, e.target.value || null)
            }
          />
        </div>
        {dayKeys.length > 0 && (
          <div className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 dark:bg-blue-500/20 dark:text-blue-200">
            Toplam {dayKeys.length} günlük tatil
          </div>
        )}
      </div>

      {dayKeys.length === 0 ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Planı oluşturmak için başlangıç ve bitiş tarihlerini seçin.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {dayKeys.map((dayKey, index) => {
            const visits = trip.days[dayKey] ?? []
            return (
              <DayCard
                key={dayKey}
                index={index + 1}
                dayKey={dayKey}
                visits={visits}
                places={places}
                placeById={placeById}
                onAddVisit={onAddVisit}
                onRemoveVisit={onRemoveVisit}
                onMoveVisit={onMoveVisit}
                onSortDayByPriority={onSortDayByPriority}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}

interface DayCardProps {
  index: number
  dayKey: string
  visits: PlannedVisit[]
  places: Place[]
  placeById: Record<string, Place>
  onAddVisit: (dayKey: string, placeId: string) => void
  onRemoveVisit: (dayKey: string, visitId: string) => void
  onMoveVisit: (dayKey: string, visitId: string, direction: -1 | 1) => void
  onSortDayByPriority: (dayKey: string) => void
}

function DayCard({
  index,
  dayKey,
  visits,
  places,
  placeById,
  onAddVisit,
  onRemoveVisit,
  onMoveVisit,
  onSortDayByPriority,
}: DayCardProps) {
  return (
    <div className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-slate-100">
            {index}. Gün
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {formatDayLabel(dayKey)}
          </p>
        </div>
        {visits.length > 1 && (
          <button
            type="button"
            onClick={() => onSortDayByPriority(dayKey)}
            className="rounded-md px-2 py-1 text-xs font-medium text-blue-600 transition hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-blue-500/10"
          >
            Önceliğe göre sırala
          </button>
        )}
      </div>

      <ol className="mb-3 flex-1 space-y-2">
        {visits.length === 0 && (
          <li className="text-sm text-slate-400">Bu güne yer eklenmedi.</li>
        )}
        {visits.map((visit, visitIndex) => {
          const place = placeById[visit.placeId]
          if (!place) return null
          return (
            <li
              key={visit.id}
              className="flex items-start justify-between gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">{visitIndex + 1}.</span>
                  <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {place.name}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${PRIORITY_META[place.priority].badge}`}
                  >
                    {PRIORITY_META[place.priority].label}
                  </span>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  aria-label="Yukarı taşı"
                  disabled={visitIndex === 0}
                  onClick={() => onMoveVisit(dayKey, visit.id, -1)}
                  className="rounded px-1 text-slate-500 transition hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-700"
                >
                  ↑
                </button>
                <button
                  type="button"
                  aria-label="Aşağı taşı"
                  disabled={visitIndex === visits.length - 1}
                  onClick={() => onMoveVisit(dayKey, visit.id, 1)}
                  className="rounded px-1 text-slate-500 transition hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-700"
                >
                  ↓
                </button>
                <button
                  type="button"
                  aria-label="Kaldır"
                  onClick={() => onRemoveVisit(dayKey, visit.id)}
                  className="rounded px-1 text-red-500 transition hover:bg-red-50 dark:hover:bg-red-500/10"
                >
                  ✕
                </button>
              </div>
            </li>
          )
        })}
      </ol>

      <select
        className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value=""
        onChange={(e) => {
          if (e.target.value) onAddVisit(dayKey, e.target.value)
          e.target.value = ''
        }}
      >
        <option value="">+ Bu güne yer ekle…</option>
        {places.map((place) => (
          <option key={place.id} value={place.id}>
            {place.name} ({PRIORITY_META[place.priority].label})
          </option>
        ))}
      </select>
    </div>
  )
}
