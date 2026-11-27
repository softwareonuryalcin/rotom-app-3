import { GEO_INDICATIONS } from '../data/demoData'

export default function GeoIndications() {
  return (
    <ul className="space-y-2.5">
      {GEO_INDICATIONS.map((g) => (
        <li
          key={g.name}
          className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm transition hover:shadow-md"
        >
          <div className="flex items-center gap-2">
            <span className="text-lg">🏅</span>
            <span className="font-semibold text-slate-900">{g.name}</span>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
              {g.city}
            </span>
          </div>
          <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-400">
            {g.type}
          </p>
          <p className="mt-0.5 text-sm text-slate-500">{g.description}</p>
        </li>
      ))}
    </ul>
  )
}
