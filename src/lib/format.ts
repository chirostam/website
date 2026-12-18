import { Month } from '@/lib/months'

export function formatDate(date: Date): string {
  const day = date.getDate()
  const month = Object.values(Month)[date.getMonth()]
  const year = date.getFullYear()

  return `${day} ${month} ${year}`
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

export function formatList(input: string[]) {
  if (input.length === 0) return ''
  if (input.length === 1) return input[0]
  if (input.length === 2) return input.join(' en ')
  return `${input.slice(0, -1).join(', ')} en ${input[input.length - 1]}`
}
