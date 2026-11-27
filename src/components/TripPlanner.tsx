import { useMemo } from 'react'
import type { Place, PlannedVisit, Trip } from '../types'
import { PRIORITY_META } from '../types'
import { formatDayLabel, getDayKeys } from '../dateUtils'
import { weatherCodeInfo, type DayWeather } from '../weather'

interface TripPlannerProps {
  trip: Trip
  places: Place[]
  weather: Record<string, DayWeather>
  onDatesChange: (startDate: string | null, endDate: string | null) => void
  onAddVisit: (dayKey: string, placeId: string) => void
  onRemoveVisit: (dayKey: string, visitId: string) => void
  onMoveVisit: (dayKey: string, visitId: string, direction: -1 | 1) => void
  onSortDayByPriority: (dayKey: string) => void
}

export default function TripPlanner({
  trip,
  places,
  weather,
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

  const inputClass = 'field'
  const labelClass =
    'mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500'

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end gap-4">
        <div>
          <label className={labelClass}>Başlangıç tarihi</label>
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
          <label className={labelClass}>Bitiş tarihi</label>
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
          <div className="rounded-lg bg-slate-900 px-3.5 py-2.5 text-sm font-medium text-white">
            Toplam {dayKeys.length} günlük tatil
          </div>
        )}
      </div>

      {dayKeys.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/60 p-8 text-center">
          <div className="text-3xl">🗓️</div>
          <p className="mt-2 text-sm text-slate-500">
            Planı oluşturmak için başlangıç ve bitiş tarihlerini seçin.
          </p>
        </div>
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
                weather={weather[dayKey]}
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
  weather: DayWeather | undefined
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
  weather,
  onAddVisit,
  onRemoveVisit,
  onMoveVisit,
  onSortDayByPriority,
}: DayCardProps) {
  return (
    <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-slate-900">{index}. Gün</h3>
          <p className="text-xs text-slate-500">{formatDayLabel(dayKey)}</p>
        </div>
        {visits.length > 1 && (
          <button
            type="button"
            onClick={() => onSortDayByPriority(dayKey)}
            className="rounded-md px-2 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-100"
          >
            Önceliğe göre sırala
          </button>
        )}
      </div>

      <WeatherLine weather={weather} hasVisits={visits.length > 0} />

      <ol className="mb-3 flex-1 space-y-2">
        {visits.length === 0 && (
          <li className="rounded-lg border border-dashed border-slate-200 px-3 py-3 text-center text-sm text-slate-400">
            Bu güne yer eklenmedi.
          </li>
        )}
        {visits.map((visit, visitIndex) => {
          const place = placeById[visit.placeId]
          if (!place) return null
          const meta = PRIORITY_META[place.priority]
          return (
            <li
              key={visit.id}
              className="flex items-start justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-slate-400">
                    {visitIndex + 1}.
                  </span>
                  <span className="text-sm font-medium text-slate-900">
                    {place.name}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${meta.badge}`}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: meta.dot }}
                    />
                    {meta.label}
                  </span>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-0.5">
                <button
                  type="button"
                  aria-label="Yukarı taşı"
                  disabled={visitIndex === 0}
                  onClick={() => onMoveVisit(dayKey, visit.id, -1)}
                  className="rounded px-1.5 py-0.5 text-slate-500 transition hover:bg-slate-200 disabled:opacity-30"
                >
                  ↑
                </button>
                <button
                  type="button"
                  aria-label="Aşağı taşı"
                  disabled={visitIndex === visits.length - 1}
                  onClick={() => onMoveVisit(dayKey, visit.id, 1)}
                  className="rounded px-1.5 py-0.5 text-slate-500 transition hover:bg-slate-200 disabled:opacity-30"
                >
                  ↓
                </button>
                <button
                  type="button"
                  aria-label="Kaldır"
                  onClick={() => onRemoveVisit(dayKey, visit.id)}
                  className="rounded px-1.5 py-0.5 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
                >
                  ✕
                </button>
              </div>
            </li>
          )
        })}
      </ol>

      <select
        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-slate-400 focus:outline-none focus:ring-4 focus:ring-slate-100"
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

function WeatherLine({
  weather,
  hasVisits,
}: {
  weather: DayWeather | undefined
  hasVisits: boolean
}) {
  if (!hasVisits) {
    return (
      <p className="mb-3 text-xs text-slate-400">
        Hava durumu için bu güne bir yer ekleyin.
      </p>
    )
  }
  if (!weather || weather.status === 'loading') {
    return (
      <p className="mb-3 text-xs text-slate-400">Hava durumu yükleniyor…</p>
    )
  }
  if (weather.status === 'unavailable') {
    return (
      <p className="mb-3 text-xs text-slate-400">
        Hava durumu verisi yok (tarih tahmin aralığı dışında).
      </p>
    )
  }
  const info = weatherCodeInfo(weather.code)
  return (
    <div className="mb-3 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
      <span className="text-lg">{info.icon}</span>
      <span className="font-medium">{info.label}</span>
      <span className="text-slate-500">
        {Math.round(weather.tmin)}° / {Math.round(weather.tmax)}°
      </span>
    </div>
  )
}
