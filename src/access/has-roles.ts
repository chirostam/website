import type { Access } from 'payload'
import type { User } from '@/payload-types'

type UserRole = NonNullable<User['role']>[number]

export const HasRole =
  (...roles: UserRole[]): Access =>
  ({ req: { user } }) =>
    Boolean(user?.role?.some((r) => roles.includes(r)))
