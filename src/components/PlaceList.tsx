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
      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/60 p-8 text-center">
        <div className="text-3xl">🧭</div>
        <p className="mt-2 text-sm text-slate-500">
          Henüz gezi yeri eklenmedi. Yukarıdaki hazır listeden ekleyin ya da
          haritaya tıklayın.
        </p>
      </div>
    )
  }

  const sorted = [...places].sort(
    (a, b) => PRIORITY_META[a.priority].order - PRIORITY_META[b.priority].order,
  )

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {sorted.map((place) => {
        const meta = PRIORITY_META[place.priority]
        return (
          <li
            key={place.id}
            className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm transition hover:shadow-md"
            style={{ borderLeft: `4px solid ${meta.dot}` }}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-slate-900">
                    {place.name}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ${meta.badge}`}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: meta.dot }}
                    />
                    {meta.label}
                  </span>
                  {place.city && (
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500">
                      {place.city}
                    </span>
                  )}
                </div>
                {place.description && (
                  <p className="mt-0.5 text-sm text-slate-500">
                    {place.description}
                  </p>
                )}
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                  📌 {place.lat.toFixed(4)}, {place.lng.toFixed(4)}
                  {scheduledCount[place.id] > 0 && (
                    <span className="ml-1 rounded-full bg-slate-100 px-2 py-0.5 font-medium text-slate-600">
                      Planda {scheduledCount[place.id]} kez
                    </span>
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onRemove(place.id)}
                className="shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50"
              >
                Sil
              </button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
