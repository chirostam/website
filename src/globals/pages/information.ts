import { HasRole } from '@/access/has-roles'
import { Elements } from '@/fields/elements'
import { Group } from '@/lib/groups'
import { Role } from '@/lib/roles'
import { RevalidatePageGlobal } from '@/revalidate/pages'
import type { GlobalConfig } from 'payload'

export const InformationPageGlobal: GlobalConfig = {
  slug: 'informationPage',
  label: 'Informatie',
  admin: {
    group: Group.PAGES,
    description: 'Dit is een pagina met praktische info over Chiro Stam en onze werking',
  },
  access: {
    read: () => true,
    update: HasRole(Role.ADMIN, Role.WEBSITE),
  },
  hooks: {
    afterChange: [RevalidatePageGlobal],
  },
  fields: [Elements],
}
