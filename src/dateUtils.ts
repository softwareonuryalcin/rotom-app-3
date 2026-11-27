/** Convert a Date to a YYYY-MM-DD key in local time. */
export function toDayKey(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function parseDayKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}

/**
 * Return the ordered list of day keys between start and end (inclusive).
 * Returns an empty list when the range is missing or invalid.
 */
export function getDayKeys(
  startDate: string | null,
  endDate: string | null,
): string[] {
  if (!startDate || !endDate) return []
  const start = parseDayKey(startDate)
  const end = parseDayKey(endDate)
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return []
  if (end < start) return []

  const keys: string[] = []
  const cursor = new Date(start)
  while (cursor <= end) {
    keys.push(toDayKey(cursor))
    cursor.setDate(cursor.getDate() + 1)
  }
  return keys
}

const WEEKDAYS = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt']
const MONTHS = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
]

/** Human readable Turkish date label, e.g. "3 Haziran Sal". */
export function formatDayLabel(key: string): string {
  const date = parseDayKey(key)
  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${WEEKDAYS[date.getDay()]}`
}
