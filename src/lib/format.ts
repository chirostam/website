import { Month } from '@/lib/months'

export function formatDate(date: Date): string {
  const day = date.getDate()
  const month = Object.values(Month)[date.getMonth()]
  const year = date.getFullYear()

  return `${day} ${month} ${year}`
}

export function getAge(date: Date): number {
  const today = new Date()
  let age = today.getFullYear() - date.getFullYear()
  const monthDiff = today.getMonth() - date.getMonth()

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < date.getDate())) age--
  return age
}

export function formatDates(dates: Date[]) {
  const f = dates.map(formatDate)
  return f.length === 0
    ? ''
    : f.length === 1
      ? f[0]
      : f.length === 2
        ? `${f[0]} tot ${f[1]}`
        : `${f.slice(0, -1).join(', ')} en ${f[f.length - 1]}`
}

export function formatList(items: string[]) {
  if (items.length === 0) return ''
  if (items.length === 1) return items[0]
  if (items.length === 2) return items.join(' en ')
  return `${items.slice(0, -1).join(', ')} en ${items[items.length - 1]}`
}

export function displayUrl(url: string) {
  return url
    .replaceAll('https://', '')
    .replaceAll('http://', '')
    .replaceAll('tel:', '')
    .replaceAll('mailto:', '')
    .replaceAll('www.', '')
}
