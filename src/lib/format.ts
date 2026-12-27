import { Day, Month } from '@/lib/date'

export function formatDate(date: Date, addWeekDay: boolean = false): string {
  const weekDay = Object.values(Day)[(date.getDay() + 6) % 7]
  const day = date.getDate()
  const month = Object.values(Month)[date.getMonth()]
  const year = date.getFullYear()

  return `${addWeekDay ? `${weekDay} ` : ""}${day} ${month} ${year}`
}

export function formatDateShort(date: Date, addWeekDay: boolean = false): string {
  const weekDay = Object.values(Day)[(date.getDay() + 6) % 7]
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = String(date.getFullYear()).slice(-2)

  return `${addWeekDay ? `${weekDay} ` : ""}${day}/${month}/${year}`
}

export function formatDates(dates: Date[], format: (date: Date) => string = formatDate) {
  const f = dates.map((date) => format(date))

  if (f.length === 2) return `${f[0]} tot ${f[1]}`
  return formatList(f)
}

export function formatAge(date: Date): number {
  const today = new Date()
  let age = today.getFullYear() - date.getFullYear()
  const monthDiff = today.getMonth() - date.getMonth()

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < date.getDate())) age--
  return age
}

export function formatList(items: string[]) {
  if (items.length === 0) return ''
  if (items.length === 1) return items[0]
  if (items.length === 2) return items.join(' en ')
  return `${items.slice(0, -1).join(', ')} en ${items[items.length - 1]}`
}
