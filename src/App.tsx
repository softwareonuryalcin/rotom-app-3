import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import MapView from './components/MapView'
import PlaceForm from './components/PlaceForm'
import PlaceList from './components/PlaceList'
import TripPlanner from './components/TripPlanner'
import CityPlacesPicker from './components/CityPlacesPicker'
import GeoIndications from './components/GeoIndications'
import Hotels from './components/Hotels'
import TransportModes from './components/TransportModes'
import Section from './components/Section'
import type { AppState, Place, PlannedVisit, TransportMode } from './types'
import { PRIORITY_META } from './types'
import { createId, loadState, saveState } from './storage'
import { getDayKeys } from './dateUtils'
import { fetchDayWeather, type DayWeather } from './weather'
import { CITIES, GEO_INDICATIONS, type DemoPlace } from './data/demoData'
import { exportPlanToPdf } from './pdf'

interface LatLng {
  lat: number
  lng: number
}

function App() {
  const [state, setState] = useState<AppState>(() => loadState())
  const [draft, setDraft] = useState<LatLng | null>(null)
  const [weather, setWeather] = useState<Record<string, DayWeather>>({})
  const weatherRequested = useRef<Record<string, string>>({})

  useEffect(() => {
    saveState(state)
  }, [state])

  const { places, trip, selectedCity } = state

  const dayKeys = useMemo(
    () => getDayKeys(trip.startDate, trip.endDate),
    [trip.startDate, trip.endDate],
  )

  const placeById = useMemo(() => {
    const map: Record<string, Place> = {}
    for (const p of places) map[p.id] = p
    return map
  }, [places])

  const scheduledCount = useMemo(() => {
    const counts: Record<string, number> = {}
    for (const visits of Object.values(trip.days)) {
      for (const visit of visits) {
        counts[visit.placeId] = (counts[visit.placeId] ?? 0) + 1
      }
    }
    return counts
  }, [trip.days])

  const addedNames = useMemo(() => new Set(places.map((p) => p.name)), [places])

  // Fetch day-by-day weather for the first planned place of each day.
  useEffect(() => {
    dayKeys.forEach((dayKey) => {
      const visits = trip.days[dayKey] ?? []
      if (visits.length === 0) return
      const place = placeById[visits[0].placeId]
      if (!place) return
      const coordKey = `${place.lat.toFixed(3)},${place.lng.toFixed(3)}`
      if (weatherRequested.current[dayKey] === coordKey) return
      weatherRequested.current[dayKey] = coordKey
      setWeather((w) => ({ ...w, [dayKey]: { status: 'loading' } }))
      fetchDayWeather(place.lat, place.lng, dayKey).then((res) => {
        setWeather((w) => ({ ...w, [dayKey]: res }))
      })
    })
  }, [dayKeys, trip.days, placeById])

  function addPlace(data: Omit<Place, 'id'>) {
    setState((prev) => ({
      ...prev,
      places: [...prev.places, { ...data, id: createId() }],
    }))
  }

  function addDemoPlace(demo: DemoPlace, city: string) {
    setState((prev) => {
      if (prev.places.some((p) => p.name === demo.name)) return prev
      return {
        ...prev,
        places: [...prev.places, { ...demo, id: createId(), city }],
      }
    })
  }

  function removePlace(id: string) {
    setState((prev) => {
      const days: Record<string, PlannedVisit[]> = {}
      for (const [dayKey, visits] of Object.entries(prev.trip.days)) {
        days[dayKey] = visits.filter((v) => v.placeId !== id)
      }
      return {
        ...prev,
        places: prev.places.filter((p) => p.id !== id),
        trip: { ...prev.trip, days },
      }
    })
  }

  function selectCity(city: string) {
    setState((prev) => ({ ...prev, selectedCity: city }))
  }

  function toggleTransport(mode: TransportMode) {
    setState((prev) => {
      const has = prev.trip.transport.includes(mode)
      return {
        ...prev,
        trip: {
          ...prev.trip,
          transport: has
            ? prev.trip.transport.filter((m) => m !== mode)
            : [...prev.trip.transport, mode],
        },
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
      const lookup: Record<string, Place> = {}
      for (const p of prev.places) lookup[p.id] = p
      const visits = [...(prev.trip.days[dayKey] ?? [])].sort((a, b) => {
        const pa = lookup[a.placeId]
        const pb = lookup[b.placeId]
        if (!pa || !pb) return 0
        return PRIORITY_META[pa.priority].order - PRIORITY_META[pb.priority].order
      })
      return {
        ...prev,
        trip: { ...prev.trip, days: { ...prev.trip.days, [dayKey]: visits } },
      }
    })
  }

  function handleExportPdf() {
    const city = CITIES.find((c) => c.name === selectedCity) ?? CITIES[0]
    exportPlanToPdf({
      trip,
      places,
      dayKeys,
      weather,
      hotels: city.hotels,
      geoIndications: GEO_INDICATIONS,
      selectedCity,
    })
  }

  const placeCount = places.length
  const dayCount = dayKeys.length

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="relative overflow-hidden bg-slate-900 text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-white/5 blur-2xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-28 left-1/4 h-64 w-64 rounded-full bg-white/5 blur-2xl"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-10 sm:py-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
            Kişisel tatil asistanı
          </span>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Gezi Planlayıcı
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
            Şehir seç, hazır tarihi yerlerden ekle veya haritada işaretle; tatil
            tarihlerini belirle, günlük planını önceliğe göre oluştur.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <HeaderStat label="Seçili şehir" value={selectedCity} />
            <HeaderStat label="Gezi yeri" value={`${placeCount}`} />
            <HeaderStat
              label="Planlı gün"
              value={dayCount > 0 ? `${dayCount} gün` : '—'}
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        <Section
          icon="🏛️"
          title="Şehir & hazır tarihi yerler"
          subtitle="Bir şehir seç, hazır listeden tek tıkla plana ekle."
          accent="bg-slate-100 text-slate-700"
        >
          <CityPlacesPicker
            selectedCity={selectedCity}
            onSelectCity={selectCity}
            onAddDemoPlace={addDemoPlace}
            addedNames={addedNames}
          />
        </Section>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Section
            icon="📍"
            title="Harita"
            subtitle="Konum seçmek için haritaya tıkla."
            accent="bg-slate-100 text-slate-700"
          >
            <MapView places={places} draft={draft} onPick={setDraft} />
          </Section>

          <Section
            icon="➕"
            title="Gezi yeri ekle"
            subtitle="Dilersen konumu manuel de girebilirsin."
            accent="bg-slate-100 text-slate-700"
          >
            <PlaceForm draft={draft} onDraftChange={setDraft} onAdd={addPlace} />
          </Section>
        </div>

        <Section
          icon="⭐"
          title="Gezi yerlerim"
          subtitle="Önceliğe göre sıralanır."
          accent="bg-slate-100 text-slate-700"
        >
          <PlaceList
            places={places}
            scheduledCount={scheduledCount}
            onRemove={removePlace}
          />
        </Section>

        <Section
          icon="🚆"
          title="Toplu taşıma türleri"
          subtitle="Tatilde kullanacağın ulaşım türlerini seç."
          accent="bg-slate-100 text-slate-700"
        >
          <TransportModes selected={trip.transport} onToggle={toggleTransport} />
        </Section>

        <Section
          icon="🗓️"
          title="Tatil planı"
          subtitle="Tarih aralığını seç, günlere yer ata."
          accent="bg-slate-100 text-slate-700"
          action={
            <button
              type="button"
              onClick={handleExportPdf}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.98]"
            >
              PDF olarak indir
            </button>
          }
        >
          <TripPlanner
            trip={trip}
            places={places}
            weather={weather}
            onDatesChange={setDates}
            onAddVisit={addVisit}
            onRemoveVisit={removeVisit}
            onMoveVisit={moveVisit}
            onSortDayByPriority={sortDayByPriority}
          />
        </Section>

        <div className="grid gap-6 lg:grid-cols-2">
          <Section
            icon="🏨"
            title={`Otel önerileri · ${selectedCity}`}
            subtitle="Seçili şehir için temel öneriler."
            accent="bg-slate-100 text-slate-700"
          >
            <Hotels selectedCity={selectedCity} />
          </Section>

          <Section
            icon="🏅"
            title="Coğrafi işaretler"
            subtitle="Yöreye özgü tescilli ürünler."
            accent="bg-slate-100 text-slate-700"
          >
            <GeoIndications />
          </Section>
        </div>

        <footer className="pb-4 pt-2 text-center text-xs text-slate-400">
          Harita: OpenStreetMap · Hava durumu: Open-Meteo
        </footer>
      </main>
    </div>
  )
}

function HeaderStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/5 px-4 py-2">
      <div className="text-[11px] uppercase tracking-wide text-slate-400">
        {label}
      </div>
      <div className="text-sm font-semibold">{value}</div>
    </div>
  )
}

export default App
