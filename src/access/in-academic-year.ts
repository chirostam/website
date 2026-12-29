import { HasRole } from '@/access/has-roles'
import { getAcademicYear } from '@/lib/date'
import { Role } from '@/lib/roles'
import type { Access } from 'payload'

export const CanEditProgram: Access = async (args) => {
  if (await HasRole(Role.ADMIN)(args)) return true

  if (!(await HasRole(Role.WEBSITE, Role.PROGRAM)(args))) return false

  const startYear = Number(getAcademicYear(new Date()).slice(0, 4))

  return {
    and: [
      { sortKey: { greater_than_equal: `${startYear}-08` } },
      { sortKey: { less_than_equal: `${startYear + 1}-07` } },
    ],
  }
}
