import { HasRole } from '@/access/has-roles'
import { Group } from '@/lib/groups'
import { Role } from '@/lib/roles'
import type { CollectionConfig } from 'payload'

export const MediaCollection: CollectionConfig = {
  slug: 'media',
  admin: {
    group: Group.ADMIN,
  },
  access: {
    read: () => true,
    create: HasRole(Role.ADMIN, Role.WEBSITE),
    update: HasRole(Role.ADMIN, Role.WEBSITE),
    delete: HasRole(Role.ADMIN, Role.WEBSITE),
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      admin: { placeholder: "Wat is de beschrijving van de foto?" },
      required: true,
    },
  ],
  upload: true,
}
