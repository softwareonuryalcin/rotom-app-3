import type { Place, Trip } from './types'
import { PRIORITY_META, TRANSPORT_META } from './types'
import { formatDayLabel } from './dateUtils'
import { weatherCodeInfo, type DayWeather } from './weather'
import type { GeoIndication, Hotel } from './data/demoData'

interface ExportArgs {
  trip: Trip
  places: Place[]
  dayKeys: string[]
  weather: Record<string, DayWeather>
  hotels: Hotel[]
  geoIndications: GeoIndication[]
  selectedCity: string
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function weatherText(w: DayWeather | undefined): string {
  if (!w || w.status !== 'ok') return 'Hava durumu verisi yok'
  const info = weatherCodeInfo(w.code)
  return `${info.icon} ${info.label} · ${Math.round(w.tmin)}° / ${Math.round(w.tmax)}°`
}

/** Build a printable HTML document and open the browser print dialog (Save as PDF). */
export function exportPlanToPdf({
  trip,
  places,
  dayKeys,
  weather,
  hotels,
  geoIndications,
  selectedCity,
}: ExportArgs): void {
  const placeById: Record<string, Place> = {}
  for (const p of places) placeById[p.id] = p

  const daysHtml = dayKeys
    .map((dayKey, index) => {
      const visits = trip.days[dayKey] ?? []
      const items = visits
        .map((v) => {
          const place = placeById[v.placeId]
          if (!place) return ''
          return `<li>${escapeHtml(place.name)} <span class="badge">${PRIORITY_META[place.priority].label}</span></li>`
        })
        .join('')
      return `
        <div class="day">
          <h3>${index + 1}. Gün — ${escapeHtml(formatDayLabel(dayKey))}</h3>
          <p class="weather">${escapeHtml(weatherText(weather[dayKey]))}</p>
          <ol>${items || '<li class="muted">Yer eklenmedi</li>'}</ol>
        </div>`
    })
    .join('')

  const transportHtml =
    trip.transport.length > 0
      ? trip.transport.map((t) => `${TRANSPORT_META[t].icon} ${TRANSPORT_META[t].label}`).join(' · ')
      : 'Seçilmedi'

  const hotelsHtml = hotels
    .map(
      (h) =>
        `<li>${escapeHtml(h.name)} (${'★'.repeat(h.stars)}) — ${h.pricePerNight} TL/gece · ${escapeHtml(h.note)}</li>`,
    )
    .join('')

  const geoHtml = geoIndications
    .map(
      (g) =>
        `<li><strong>${escapeHtml(g.name)}</strong> (${escapeHtml(g.city)}) — ${escapeHtml(g.type)}</li>`,
    )
    .join('')

  const range =
    trip.startDate && trip.endDate
      ? `${trip.startDate} – ${trip.endDate} (${dayKeys.length} gün)`
      : 'Tarih seçilmedi'

  const html = `<!doctype html>
<html lang="tr"><head><meta charset="utf-8"><title>Tatil Planı</title>
<style>
  * { font-family: Arial, Helvetica, sans-serif; }
  body { color: #1e293b; padding: 24px; }
  h1 { margin: 0 0 4px; }
  h2 { border-bottom: 2px solid #e2e8f0; padding-bottom: 4px; margin-top: 28px; }
  .meta { color: #475569; margin: 0 0 8px; }
  .day { border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px 14px; margin: 10px 0; break-inside: avoid; }
  .day h3 { margin: 0 0 4px; }
  .weather { color: #2563eb; margin: 0 0 6px; font-size: 14px; }
  .badge { background: #eef2ff; color: #4338ca; border-radius: 10px; padding: 1px 8px; font-size: 11px; }
  .muted { color: #94a3b8; }
  ol, ul { margin: 4px 0; padding-left: 20px; }
  li { margin: 2px 0; }
</style></head>
<body>
  <h1>🗺️ Tatil Planı</h1>
  <p class="meta">Şehir: <strong>${escapeHtml(selectedCity)}</strong></p>
  <p class="meta">Tarih aralığı: <strong>${escapeHtml(range)}</strong></p>
  <p class="meta">Toplu taşıma: ${escapeHtml(transportHtml)}</p>

  <h2>Günlük Program</h2>
  ${daysHtml || '<p class="muted">Planlanan gün yok.</p>'}

  <h2>Otel Önerileri (${escapeHtml(selectedCity)})</h2>
  <ul>${hotelsHtml || '<li class="muted">Öneri yok</li>'}</ul>

  <h2>Coğrafi İşaretler</h2>
  <ul>${geoHtml}</ul>
</body></html>`

  const printWindow = window.open('', '_blank')
  if (!printWindow) {
    alert('PDF çıktısı için pop-up penceresine izin verin.')
    return
  }
  printWindow.document.open()
  printWindow.document.write(html)
  printWindow.document.close()
  printWindow.focus()
  // Give the new window a moment to render before printing.
  setTimeout(() => printWindow.print(), 300)
}
