export function getAcademicYear(date: Date): string {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const startYear = month >= 9 ? year : year - 1
  const endYear = String(startYear + 1).slice(-2)
  return `${startYear}-${endYear}`
}

export enum Month {
  JANUARY = 'januari',
  FEBRUARY = 'februari',
  MARCH = 'maart',
  APRIL = 'april',
  MAY = 'mei',
  JUNE = 'juni',
  JULY = 'juli',
  AUGUST = 'augustus',
  SEPTEMBER = 'september',
  OCTOBER = 'oktober',
  NOVEMBER = 'november',
  DECEMBER = 'december',
}

export enum Day {
  MONDAY = 'maandag',
  TUESDAY = 'dinsdag',
  WEDNESDAY = 'woensdag',
  THURSDAY = 'donderdag',
  FRIDAY = 'vrijdag',
  SATURDAY = 'zaterdag',
  SUNDAY = 'zondag',
}
