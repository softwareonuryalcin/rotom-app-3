export type DayWeather =
  | { status: 'loading' }
  | { status: 'unavailable' }
  | { status: 'ok'; code: number; tmax: number; tmin: number }

interface WmoInfo {
  label: string
  icon: string
}

/** Map a WMO weather code to a Turkish label and emoji icon. */
export function weatherCodeInfo(code: number): WmoInfo {
  if (code === 0) return { label: 'Açık', icon: '☀️' }
  if (code === 1 || code === 2) return { label: 'Az bulutlu', icon: '🌤️' }
  if (code === 3) return { label: 'Bulutlu', icon: '☁️' }
  if (code === 45 || code === 48) return { label: 'Sisli', icon: '🌫️' }
  if (code >= 51 && code <= 57) return { label: 'Çisenti', icon: '🌦️' }
  if (code >= 61 && code <= 67) return { label: 'Yağmurlu', icon: '🌧️' }
  if (code >= 71 && code <= 77) return { label: 'Karlı', icon: '🌨️' }
  if (code >= 80 && code <= 82) return { label: 'Sağanak', icon: '🌧️' }
  if (code >= 85 && code <= 86) return { label: 'Kar sağanağı', icon: '🌨️' }
  if (code >= 95) return { label: 'Gök gürültülü', icon: '⛈️' }
  return { label: 'Bilinmiyor', icon: '❓' }
}

/**
 * Fetch the daily forecast for a single day/coordinate from Open-Meteo.
 * Returns 'unavailable' when the date is outside the forecast window.
 */
export async function fetchDayWeather(
  lat: number,
  lng: number,
  dateKey: string,
): Promise<DayWeather> {
  try {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto` +
      `&start_date=${dateKey}&end_date=${dateKey}`
    const res = await fetch(url)
    if (!res.ok) return { status: 'unavailable' }
    const data = await res.json()
    const daily = data?.daily
    const code = daily?.weather_code?.[0]
    const tmax = daily?.temperature_2m_max?.[0]
    const tmin = daily?.temperature_2m_min?.[0]
    if (
      typeof code !== 'number' ||
      typeof tmax !== 'number' ||
      typeof tmin !== 'number'
    ) {
      return { status: 'unavailable' }
    }
    return { status: 'ok', code, tmax, tmin }
  } catch {
    return { status: 'unavailable' }
  }
}
