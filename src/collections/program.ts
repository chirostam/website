import { HasRole } from '@/access/has-roles'
import { createEditor, linkFeature } from '@/fields/editor'
import { LinkFields } from '@/fields/link'
import { Month } from '@/lib/date'
import { Group } from '@/lib/groups'
import { Role } from '@/lib/roles'
import { slugify } from '@/lib/slugify'
import { RevalidateProgramsAfterChange, RevalidateProgramsAfterDelete } from '@/revalidate/program'
import {
  BoldFeature,
  FixedToolbarFeature,
  ItalicFeature,
  OrderedListFeature,
  UnorderedListFeature,
} from '@payloadcms/richtext-lexical'
import type { ArrayFieldValidation, CollectionConfig, Field } from 'payload'
import { array } from 'payload/shared'

const currentYear = new Date().getFullYear()

export const yearOptions = Array.from({ length: 7 }, (_, i) => {
  const year = String(currentYear - 2 + i)
  return { label: year, value: year }
})

const monthOrder = Object.values(Month) as string[]

type Period = { month?: string; year?: string }

const periodKey = (p: Period) =>
  `${p.year ?? '0000'}-${String(Math.max(monthOrder.indexOf(p.month ?? ''), 0)).padStart(2, '0')}`

const validatePeriods: ArrayFieldValidation = async (value, options) => {
  const result = await array(value, options)
  if (result !== true) return result

  const { title } = options.data as { title?: string }
  if (!title) return true

  const { totalDocs } = await options.req.payload.count({
    collection: 'programs',
    where: {
      and: [
        { slug: { equals: slugify(title) } },
        ...(options.id ? [{ id: { not_equals: options.id } }] : []),
      ],
    },
    req: options.req,
  })

  return totalDocs === 0 || 'Er bestaat al een Stamblad voor deze periode(s).'
}

const BaseActivityFields: Field[] = [
  {
    name: 'title',
    label: 'Titel',
    admin: { placeholder: 'Title van de activiteit' },
    type: 'text',
    required: true,
    minLength: 2,
    maxLength: 128,
  },
  {
    type: 'row',
    fields: [
      {
        name: 'startDate',
        label: 'Datum (start)',
        type: 'date',
        required: true,
        admin: {
          date: { pickerAppearance: 'dayOnly', displayFormat: 'dd/MM/yyyy' },
        },
      },
      {
        name: 'endDate',
        label: 'Datum (einde)',
        type: 'date',
        admin: {
          date: { pickerAppearance: 'dayOnly', displayFormat: 'dd/MM/yyyy' },
        },
      },
    ],
  },
  {
    name: 'description',
    label: 'Beschrijving',
    admin: { placeholder: 'Beschrijving van de activiteit' },
    type: 'textarea',
    minLength: 8,
    maxLength: 128,
  },
]

const LinkField: Field = {
  name: 'link',
  label: 'Link',
  labels: { singular: 'Link', plural: 'Links' },
  admin: {
    description: 'Link naar het formulier of een relevante pagina',
  },
  type: 'array',
  maxRows: 1,
  fields: LinkFields,
}

const ImageField: Field = {
  name: 'image',
  label: 'Afbeelding',
  type: 'upload',
  relationTo: 'media',
  filterOptions: () => {
    return {
      mimeType: { contains: 'image' },
    }
  },
}

const ActivityFields: Field[] = [...BaseActivityFields, ImageField]

const ImportantDateFields: Field[] = [...BaseActivityFields, LinkField]

export const ProgramCollection: CollectionConfig = {
  slug: 'programs',
  labels: {
    singular: 'Stamblad',
    plural: 'Stambladen',
  },
  admin: {
    group: Group.COLLECTIONS,
    useAsTitle: 'title',
    description:
      "Alleen de 2 laatste (bepaald via de datum van de periode's) Stambladen worden op de pagina getoond",
  },
  access: {
    read: () => true,
    create: HasRole(Role.ADMIN, Role.WEBSITE, Role.PROGRAM),
    update: HasRole(Role.ADMIN, Role.WEBSITE, Role.PROGRAM),
    delete: HasRole(Role.ADMIN, Role.WEBSITE, Role.PROGRAM),
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (!data?.periods) return data

        const sorted = [...(data.periods as Period[])].sort((a, b) =>
          periodKey(a).localeCompare(periodKey(b)),
        )

        data.periods = sorted
        data.title = sorted.map((p) => `${p.month} ${p.year}`).join(', ')
        data.sortKey = sorted.length ? periodKey(sorted[sorted.length - 1]) : ''

        return data
      },
    ],
    afterChange: [RevalidateProgramsAfterChange],
    afterDelete: [RevalidateProgramsAfterDelete],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: { hidden: true },
    },
    {
      name: 'slug',
      label: 'Slug',
      type: 'text',
      required: true,
      unique: true,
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
      name: 'sortKey',
      type: 'text',
      index: true,
      admin: { hidden: true },
    },
    {
      name: 'periods',
      label: 'Periodes',
      labels: {
        singular: 'Periode',
        plural: 'Periodes',
      },
      admin: {
        description: 'Over welke periode(s) gaat dit Stamblad?',
      },
      type: 'array',
      required: true,
      minRows: 1,
      maxRows: 4,
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'month',
              label: 'Maand',
              type: 'select',
              options: Object.values(Month),
              required: true,
              admin: { width: '50%' },
            },
            {
              name: 'year',
              label: 'Jaar',
              type: 'select',
              options: yearOptions,
              defaultValue: String(currentYear),
              required: true,
              admin: { width: '50%' },
            },
          ],
        },
      ],
      validate: validatePeriods,
    },
    {
      name: 'important',
      label: 'Belangrijk',
      type: 'group',
      fields: [
        {
          name: 'description',
          label: 'Beschrijving',
          type: 'richText',
          editor: createEditor([
            ItalicFeature(),
            BoldFeature(),
            linkFeature,
            OrderedListFeature(),
            UnorderedListFeature(),
            FixedToolbarFeature(),
          ]),
        },
        {
          name: 'dates',
          label: 'Belangrijke Datums',
          labels: { plural: 'Belangrijke Datums', singular: 'Belangrijke Datum' },
          admin: {
            description: 'Zijn er activiteiten of belangrijke datums?',
          },
          type: 'array',
          maxRows: 8,
          fields: ImportantDateFields,
        },
      ],
    },
    {
      name: 'groups',
      label: 'Groepen',
      labels: { plural: 'Groepen', singular: 'Groep' },
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'group',
          label: 'Afdeling',
          type: 'relationship',
          relationTo: 'groups',
          required: true,
          hasMany: false,
        },

        {
          name: 'description',
          label: 'Beschrijving',
          type: 'richText',
          editor: createEditor([
            ItalicFeature(),
            BoldFeature(),
            linkFeature,
            OrderedListFeature(),
            UnorderedListFeature(),
            FixedToolbarFeature(),
          ]),
        },
        {
          name: 'programType',
          label: 'Soort Stamblad',
          type: 'radio',
          defaultValue: 'activities',
          required: true,
          options: [
            { label: 'Activiteiten', value: 'activities' },
            { label: 'Afbeelding', value: 'image' },
          ],
          admin: { layout: 'horizontal' },
        },
        {
          name: 'activities',
          label: 'Activiteiten',
          labels: { plural: 'Activiteiten', singular: 'Activiteit' },
          type: 'array',
          minRows: 1,
          maxRows: 16,
          required: true,
          fields: ActivityFields,
          admin: {
            condition: (_, siblingData) => siblingData?.programType !== 'image',
          },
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
          admin: {
            condition: (_, siblingData) => siblingData?.programType === 'image',
          },
        },
      ],
    },
  ],
}
