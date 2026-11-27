import type { Place } from '../types'
import { PRIORITY_META } from '../types'

interface PlaceListProps {
  places: Place[]
  scheduledCount: Record<string, number>
  onRemove: (id: string) => void
}

export default function PlaceList({
  places,
  scheduledCount,
  onRemove,
}: PlaceListProps) {
  if (places.length === 0) {
    return (
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Henüz gezi yeri eklenmedi. Haritaya tıklayıp soldaki formu doldurun.
      </p>
    )
  }

  const sorted = [...places].sort(
    (a, b) => PRIORITY_META[a.priority].order - PRIORITY_META[b.priority].order,
  )

  return (
    <ul className="space-y-2">
      {sorted.map((place) => (
        <li
          key={place.id}
          className="rounded-lg border border-slate-200 dark:border-slate-700 p-3"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-medium text-slate-900 dark:text-slate-100">
                  {place.name}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${PRIORITY_META[place.priority].badge}`}
                >
                  {PRIORITY_META[place.priority].label}
                </span>
              </div>
              {place.description && (
                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                  {place.description}
                </p>
              )}
              <p className="mt-0.5 text-xs text-slate-400">
                {place.lat.toFixed(4)}, {place.lng.toFixed(4)}
                {scheduledCount[place.id] > 0 &&
                  ` · Planda ${scheduledCount[place.id]} kez`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onRemove(place.id)}
              className="shrink-0 rounded-md px-2 py-1 text-xs font-medium text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
            >
              Sil
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}
