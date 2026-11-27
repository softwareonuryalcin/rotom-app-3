import { useState } from 'react'
import type { Place, Priority } from '../types'
import { PRIORITY_META } from '../types'

interface LatLng {
  lat: number
  lng: number
}

interface PlaceFormProps {
  draft: LatLng | null
  onDraftChange: (pos: LatLng | null) => void
  onAdd: (place: Omit<Place, 'id'>) => void
}

const priorities: Priority[] = ['high', 'medium', 'low']

export default function PlaceForm({ draft, onDraftChange, onAdd }: PlaceFormProps) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [lat, setLat] = useState('')
  const [lng, setLng] = useState('')
  const [error, setError] = useState('')
  const [lastDraft, setLastDraft] = useState<LatLng | null>(draft)

  // Sync the lat/lng inputs when a new point is picked on the map.
  if (draft !== lastDraft) {
    setLastDraft(draft)
    if (draft) {
      setLat(draft.lat.toFixed(6))
      setLng(draft.lng.toFixed(6))
    }
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    const latNum = Number(lat)
    const lngNum = Number(lng)

    if (!name.trim()) {
      setError('Lütfen gezi yerinin adını girin.')
      return
    }
    if (
      !Number.isFinite(latNum) ||
      !Number.isFinite(lngNum) ||
      latNum < -90 ||
      latNum > 90 ||
      lngNum < -180 ||
      lngNum > 180
    ) {
      setError('Haritadan bir nokta seçin ya da geçerli bir konum girin.')
      return
    }

    onAdd({
      name: name.trim(),
      description: description.trim(),
      lat: latNum,
      lng: lngNum,
      priority,
    })

    setName('')
    setDescription('')
    setPriority('medium')
    setLat('')
    setLng('')
    setError('')
    onDraftChange(null)
  }

  const inputClass = 'field'
  const labelClass =
    'mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500'

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">
      <div>
        <label className={labelClass}>Gezi yeri adı</label>
        <input
          className={inputClass}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Örn. Ayasofya"
        />
      </div>

      <div>
        <label className={labelClass}>Açıklama</label>
        <textarea
          className={inputClass}
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Kısa not (isteğe bağlı)"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Enlem (lat)</label>
          <input
            className={inputClass}
            value={lat}
            onChange={(e) => {
              setLat(e.target.value)
              const n = Number(e.target.value)
              if (Number.isFinite(n) && lng !== '')
                onDraftChange({ lat: n, lng: Number(lng) })
            }}
            placeholder="41.0082"
          />
        </div>
        <div>
          <label className={labelClass}>Boylam (lng)</label>
          <input
            className={inputClass}
            value={lng}
            onChange={(e) => {
              setLng(e.target.value)
              const n = Number(e.target.value)
              if (Number.isFinite(n) && lat !== '')
                onDraftChange({ lat: Number(lat), lng: n })
            }}
            placeholder="28.9784"
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>Öncelik</label>
        <div className="flex gap-2">
          {priorities.map((p) => {
            const meta = PRIORITY_META[p]
            const active = priority === p
            return (
              <button
                key={p}
                type="button"
                onClick={() => setPriority(p)}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition active:scale-95 ${
                  active
                    ? 'border-slate-900 bg-white text-slate-900 shadow-sm ring-1 ring-slate-900'
                    : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
                }`}
              >
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: meta.dot }}
                />
                {meta.label}
              </button>
            )
          })}
        </div>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
          {error}
        </p>
      )}

      <p className="flex items-center gap-1.5 text-xs text-slate-400">
        💡 Konumu belirlemek için haritaya tıklayabilirsiniz.
      </p>

      <button
        type="submit"
        className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.98]"
      >
        Gezi yeri ekle
      </button>
    </form>
  )
}
