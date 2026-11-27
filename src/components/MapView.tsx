import { useMemo } from 'react'
import { MapContainer, Marker, Popup, TileLayer, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import type { Place } from '../types'
import { PRIORITY_META } from '../types'

interface LatLng {
  lat: number
  lng: number
}

interface MapViewProps {
  places: Place[]
  draft: LatLng | null
  onPick: (pos: LatLng) => void
}

function pinIcon(color: string, highlight = false): L.DivIcon {
  const ring = highlight ? 'box-shadow:0 0 0 4px rgba(37,99,235,.35);' : ''
  return L.divIcon({
    className: '',
    html: `<span style="
      display:block;width:20px;height:20px;border-radius:50% 50% 50% 0;
      background:${color};border:2px solid #fff;transform:rotate(-45deg);
      ${ring}"></span>`,
    iconSize: [20, 20],
    iconAnchor: [10, 20],
    popupAnchor: [0, -18],
  })
}

function ClickHandler({ onPick }: { onPick: (pos: LatLng) => void }) {
  useMapEvents({
    click(event) {
      onPick({ lat: event.latlng.lat, lng: event.latlng.lng })
    },
  })
  return null
}

export default function MapView({ places, draft, onPick }: MapViewProps) {
  const center = useMemo<[number, number]>(() => {
    if (draft) return [draft.lat, draft.lng]
    if (places.length > 0) return [places[0].lat, places[0].lng]
    return [41.0082, 28.9784] // İstanbul
  }, [draft, places])

  return (
    <MapContainer
      center={center}
      zoom={places.length > 0 || draft ? 11 : 6}
      scrollWheelZoom
      className="h-[420px] w-full rounded-xl"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <ClickHandler onPick={onPick} />

      {places.map((place) => (
        <Marker
          key={place.id}
          position={[place.lat, place.lng]}
          icon={pinIcon(PRIORITY_META[place.priority].dot)}
        >
          <Popup>
            <strong>{place.name}</strong>
            <br />
            Öncelik: {PRIORITY_META[place.priority].label}
            {place.description && (
              <>
                <br />
                {place.description}
              </>
            )}
          </Popup>
        </Marker>
      ))}

      {draft && (
        <Marker position={[draft.lat, draft.lng]} icon={pinIcon('#2563eb', true)}>
          <Popup>Yeni gezi yeri konumu</Popup>
        </Marker>
      )}
    </MapContainer>
  )
}
