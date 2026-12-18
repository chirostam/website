import { HasRole } from '@/access/has-roles'
import { createEditor } from '@/fields/editor'
import { Group } from '@/lib/groups'
import { Role } from '@/lib/roles'
import { RevalidatePageGlobal } from '@/revalidate/pages'
import {
  BoldFeature,
  FixedToolbarFeature,
  ItalicFeature,
  LinkFeature,
  OrderedListFeature,
  UnorderedListFeature,
} from '@payloadcms/richtext-lexical'
import type { GlobalConfig } from 'payload'

export const OurTeamPageGlobal: GlobalConfig = {
  slug: 'ourTeamPage',
  label: 'Ons Team',
  admin: {
    group: Group.PAGES,
    description: "Dit is een pagina met info over de leidingsploeg, groepsleiding en VB's",
  },
  access: {
    read: () => true,
    update: HasRole(Role.ADMIN, Role.WEBSITE),
  },
  hooks: {
    afterChange: [RevalidatePageGlobal],
  },
  fields: [
    {
      name: 'supervisors',
      label: 'De Leidingsploeg',
      type: 'richText',
      editor: createEditor([
        BoldFeature(),
        ItalicFeature(),
        LinkFeature({ disableAutoLinks: true }),
        OrderedListFeature(),
        UnorderedListFeature(),
        FixedToolbarFeature(),
      ]),
      required: true,
    },
    {
      name: 'headSupervisors',
      label: 'Groepsleiding',
      type: 'richText',
      editor: createEditor([
        BoldFeature(),
        ItalicFeature(),
        LinkFeature({ disableAutoLinks: true }),
        OrderedListFeature(),
        UnorderedListFeature(),
        FixedToolbarFeature(),
      ]),
      required: true,
    },
    {
      name: 'adultSupervisors',
      label: "VB's",
      type: 'richText',
      editor: createEditor([
        BoldFeature(),
        ItalicFeature(),
        LinkFeature({ disableAutoLinks: true }),
        OrderedListFeature(),
        UnorderedListFeature(),
        FixedToolbarFeature(),
      ]),
      required: true,
    },
  ],
}
