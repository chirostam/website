import { HasRole } from '@/access/has-roles'
import { Group } from '@/lib/groups'
import { Role } from '@/lib/roles'
import type { CollectionConfig } from 'payload'

export const UsersCollection: CollectionConfig = {
  slug: 'users',
  labels: { plural: 'Gebruikers', singular: 'Gebruiker' },
  admin: {
    useAsTitle: 'email',
    group: Group.ADMIN,
  },
  access: {
    read: () => true,
    create: HasRole(Role.ADMIN),
    update: HasRole(Role.ADMIN),
    delete: HasRole(Role.ADMIN),
  },
  auth: true,
  fields: [
    {
      name: 'role',
      label: 'Rol',
      type: 'select',
      hasMany: true,
      options: Object.values(Role),
    },
  ],
}
