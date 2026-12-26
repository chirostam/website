import { HasRole } from '@/access/has-roles'
import { ValidatePhone } from '@/fields/link'
import { Group } from '@/lib/groups'
import { Role } from '@/lib/roles'
import { slugify } from '@/lib/slugify'
import { RevalidateGroupsAfterChange, RevalidateGroupsAfterDelete } from '@/revalidate/groups'
import type { CollectionConfig } from 'payload'

const FIRST_YEAR = 2022

const getYearOptions = () => {
  const now = new Date()
  const currentStartYear = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1

  const options: { label: string; value: string }[] = []
  for (let year = FIRST_YEAR; year < currentStartYear; year++) {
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
      admin: { placeholder: 'Naam van de afdeling' },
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
        hidden: true,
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
          admin: { placeholder: 'Naam van de leiding' },
          type: 'text',
          required: true,
        },
        {
          name: 'birthDate',
          label: 'Geboortedatum',
          admin: { placeholder: 'Geboortedatum van de leiding' },
          type: 'date',
          required: true,
        },
        {
          name: 'study',
          label: 'Studie',
          admin: { placeholder: 'Studie van de leiding' },
          type: 'text',
          required: true,
        },
        {
          name: 'favouriteChiroGame',
          label: 'Favoriete Chirospel',
          admin: { placeholder: 'Favoriete Chirospel van de leiding' },
          type: 'text',
          required: true,
        },
        {
          name: "isHeadSupervisor",
          label: "Groepsleiding?",
          admin: { description: "Is deze persoon groepsleiding?" },
          type: "checkbox",
        },
        {
          name: "headSupervisorSince",
          label: "Sinds wanneer groepsleiding?",
          type: "date",
          required: true,
          admin: {
            condition: (_, siblingData) => Boolean(siblingData?.isHeadSupervisor),
          },
        },
        {
          name: 'phone',
          label: 'Telefoonnummer',
          type: 'text',
          required: true,
          admin: {
            description: 'Bv. +32 000 00 00 00',
            placeholder: '+32 000 00 00 00',
            condition: (_, siblingData) => Boolean(siblingData?.isHeadSupervisor),
          },
          validate: ValidatePhone,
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
          label: 'Vorige Afdelingen',
          labels: {
            singular: 'Jaar',
            plural: 'Vorige Afdelingen',
          },
          type: 'array',
          minRows: 0,
          maxRows: 10,
          fields: [
            {
              name: 'year',
              label: 'Jaar',
              admin: { placeholder: 'Over welk jaar gaat het?' },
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
