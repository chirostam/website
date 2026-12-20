import { HasRole } from '@/access/has-roles'
import { Group } from '@/lib/groups'
import { Role } from '@/lib/roles'
import { slugify } from '@/lib/slugify'
import { RevalidateGroupsAfterChange, RevalidateGroupsAfterDelete } from '@/revalidate/groups'
import type { CollectionConfig } from 'payload'

const FIRST_YEAR = 2023

const getYearOptions = () => {
  const now = new Date()
  const currentStartYear = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1

  const options: { label: string; value: string }[] = []
  for (let year = FIRST_YEAR; year <= currentStartYear; year++) {
    const value = `${year}-${year + 1}`
    options.push({ label: value, value })
  }
  return options
}

export const GroupsCollection: CollectionConfig = {
  slug: 'groups',
  labels: {
    singular: 'Afdeling',
    plural: 'Afdelingen',
  },
  admin: {
    group: Group.COLLECTIONS,
    useAsTitle: 'title',
  },
  access: {
    read: () => true,
    create: HasRole(Role.ADMIN, Role.WEBSITE),
    update: HasRole(Role.ADMIN, Role.WEBSITE),
    delete: HasRole(Role.ADMIN, Role.WEBSITE),
  },
  hooks: {
    afterChange: [RevalidateGroupsAfterChange],
    afterDelete: [RevalidateGroupsAfterDelete],
  },
  fields: [
    {
      name: 'title',
      label: 'Naam',
      admin: { placeholder: "Naam van de afdeling" },
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      label: 'Slug',
      type: 'text',
      required: true,
      admin: {
        readOnly: true,
      },
      hooks: {
        beforeChange: [
          ({ value, data }) => {
            if (!data?.title) return value
            return slugify(data.title)
          },
        ],
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'minAge',
          label: 'Leeftijd (minimum)',
          type: 'number',
          defaultValue: 6,
          min: 6,
          max: 18,
          required: true,
        },
        {
          name: 'maxAge',
          label: 'Leeftijd (maximum)',
          type: 'number',
          defaultValue: 7,
          min: 6,
          max: 18,
          required: true,
        },
      ],
    },
    {
      name: 'image',
      label: 'Afbeelding',
      type: 'upload',
      relationTo: 'media',
      filterOptions: {
        mimeType: { contains: 'image' },
      },
      required: true,
    },
    {
      name: 'supervisors',
      label: 'Leiding',
      labels: {
        singular: 'Leiding',
        plural: 'Leiding',
      },
      type: 'array',
      fields: [
        {
          name: 'name',
          label: 'Naam',
          admin: {placeholder: "Naam van de leiding"},
          type: 'text',
          required: true,
        },
        {
          name: 'study',
          label: 'Studie',
          admin: {placeholder: "Studie van de leiding"},
          type: 'text',
          required: true,
        },
        {
          name: 'favouriteChiroGame',
          label: 'Favoriete Chirospel',
          admin: {placeholder: "Favoriete Chirospel van de leiding"},
          type: 'text',
          required: true,
        },
        {
          name: 'favouriteFood',
          label: 'Favoriete eten op kamp',
          admin: {placeholder: "Favoriete eten op kamp van de leiding"},
          type: 'text',
          required: true,
        },
        {
          name: 'image',
          label: 'Afbeelding',
          type: 'upload',
          relationTo: 'media',
          filterOptions: {
            mimeType: { contains: 'image' },
          },
          required: true,
        },
        {
          name: 'history',
          label: 'Vorige groepen',
          labels: {
            singular: 'Jaar',
            plural: 'Vorige groepen',
          },
          type: 'array',
          required: true,
          minRows: 0,
          maxRows: 10,
          fields: [
            {
              name: 'year',
              label: 'Jaar',
              admin: {placeholder: "Over welk jaar gaat het?"},
              type: 'select',
              required: true,
              options: getYearOptions(),
            },
            {
              name: 'group',
              label: 'Afdeling',
              type: 'relationship',
              relationTo: 'groups',
              required: true,
            },
          ],
        },
      ],
    },
  ],
}
