import { HasRole } from '@/access/has-roles'
import { Group } from '@/lib/groups'
import { Role } from '@/lib/roles'
import { RevalidateSiteSettings } from '@/revalidate/site-settings'
import type { GlobalConfig } from 'payload'

export const SiteSettingsGlobal: GlobalConfig = {
  slug: 'siteSettings',
  label: 'Website Instellingen',
  admin: {
    group: Group.ADMIN,
    description: 'Pas instellingen voor de hele website aan',
  },
  access: {
    read: () => true,
    update: HasRole(Role.ADMIN, Role.WEBSITE),
  },
  hooks: { afterChange: [RevalidateSiteSettings] },
  fields: [
    {
      name: 'ogImage',
      label: 'OG Afbeelding',
      admin: {
        description: 'Dit is de afbeelding van de website (OG)',
      },
      type: 'upload',
      relationTo: 'media',
      filterOptions: {
        mimeType: { contains: 'image' },
      },
      required: true,
    },
    {
      name: 'programImage',
      label: 'Stamblad Afbeelding',
      admin: {
        description: 'Dit is de afbeelding voor elk Stamblad',
      },
      type: 'upload',
      relationTo: 'media',
      filterOptions: {
        mimeType: { contains: 'image' },
      },
      required: true,
    },
  ],
}
