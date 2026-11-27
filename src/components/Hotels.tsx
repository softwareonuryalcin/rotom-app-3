import { CITIES } from '../data/demoData'

interface HotelsProps {
  selectedCity: string
}

export default function Hotels({ selectedCity }: HotelsProps) {
  const city = CITIES.find((c) => c.name === selectedCity) ?? CITIES[0]

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {city.hotels.map((hotel) => (
        <div
          key={hotel.name}
          className="flex items-start justify-between gap-2 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm transition hover:shadow-md"
        >
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-900">{hotel.name}</span>
              <span className="text-sm tracking-tight text-slate-400">
                {'★'.repeat(hotel.stars)}
              </span>
            </div>
            <p className="mt-0.5 text-sm text-slate-500">{hotel.note}</p>
          </div>
          <span className="shrink-0 rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700">
            {hotel.pricePerNight} TL/gece
          </span>
        </div>
      ))}
    </div>
  )
}
