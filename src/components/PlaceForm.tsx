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

  const inputClass =
    'w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500'

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Gezi yeri adı
        </label>
        <input
          className={inputClass}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Örn. Ayasofya"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Açıklama
        </label>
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
          <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Enlem (lat)
          </label>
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
          <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Boylam (lng)
          </label>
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
        <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Öncelik
        </label>
        <div className="flex gap-2">
          {priorities.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPriority(p)}
              className={`flex-1 rounded-lg border px-3 py-2 text-sm font-medium transition ${
                priority === p
                  ? 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-500/20 dark:text-blue-200'
                  : 'border-slate-300 text-slate-600 dark:border-slate-600 dark:text-slate-300'
              }`}
            >
              {PRIORITY_META[p].label}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

      <p className="text-xs text-slate-500 dark:text-slate-400">
        İpucu: Konumu belirlemek için haritaya tıklayabilirsiniz.
      </p>

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        Gezi yeri ekle
      </button>
    </form>
  )
}
