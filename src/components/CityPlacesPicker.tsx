import { CITIES, type DemoPlace } from '../data/demoData'
import { PRIORITY_META } from '../types'

interface CityPlacesPickerProps {
  selectedCity: string
  onSelectCity: (city: string) => void
  onAddDemoPlace: (place: DemoPlace, city: string) => void
  addedNames: Set<string>
}

export default function CityPlacesPicker({
  selectedCity,
  onSelectCity,
  onAddDemoPlace,
  addedNames,
}: CityPlacesPickerProps) {
  const city = CITIES.find((c) => c.name === selectedCity) ?? CITIES[0]

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {CITIES.map((c) => (
          <button
            key={c.name}
            type="button"
            onClick={() => onSelectCity(c.name)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition active:scale-95 ${
              c.name === selectedCity
                ? 'bg-slate-900 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      <ul className="grid gap-3 sm:grid-cols-2">
        {city.places.map((place) => {
          const added = addedNames.has(place.name)
          const meta = PRIORITY_META[place.priority]
          return (
            <li
              key={place.name}
              className="group flex items-center justify-between gap-3 overflow-hidden rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              style={{ borderLeft: `4px solid ${meta.dot}` }}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="truncate font-semibold text-slate-900">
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
                </div>
                <p className="mt-0.5 truncate text-sm text-slate-500">
                  {place.description}
                </p>
              </div>
              <button
                type="button"
                disabled={added}
                onClick={() => onAddDemoPlace(place, city.name)}
                className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition active:scale-95 ${
                  added
                    ? 'cursor-default bg-slate-100 text-slate-400'
                    : 'bg-slate-900 text-white shadow-sm hover:bg-slate-800'
                }`}
              >
                {added ? '✓ Eklendi' : '+ Ekle'}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
