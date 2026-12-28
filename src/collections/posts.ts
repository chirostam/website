import type { CollectionConfig, TextFieldSingleValidation } from 'payload'
import { Group } from '@/lib/groups'
import { createEditor, linkFeature } from '@/fields/editor'
import {
  BoldFeature,
  FixedToolbarFeature,
  ItalicFeature,
  OrderedListFeature,
  UnorderedListFeature,
} from '@payloadcms/richtext-lexical'
import { slugify } from '@/lib/slugify'
import { HasRole } from '@/access/has-roles'
import { Role } from '@/lib/roles'
import { RevalidatePostsAfterChange, RevalidatePostsAfterDelete } from '@/revalidate/posts'
import { LinkFields } from '@/fields/link'
import { getAcademicYear } from '@/lib/date'
import { text } from 'payload/shared'

const validateUniqueTitle: TextFieldSingleValidation = async (value, options) => {
  const result = text(value, options)
  if (result !== true) return result

  const { data, id, req } = options
  const date = (data as { date?: string })?.date

  if (!value || !date || !req.payload) return true

  const { totalDocs } = await req.payload.count({
    collection: 'posts',
    where: {
      and: [
        { academicYear: { equals: getAcademicYear(new Date(date)) } },
        { slug: { equals: slugify(value) } },
        ...(id ? [{ id: { not_equals: id } }] : []),
      ],
    },
    req,
  })

  return totalDocs === 0 || 'Er bestaat al een bericht met deze titel in dit Chirojaar.'
}

export const PostsCollection: CollectionConfig = {
  slug: 'posts',
  labels: {
    singular: 'Bericht',
    plural: 'Berichten',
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
    afterChange: [RevalidatePostsAfterChange],
    afterDelete: [RevalidatePostsAfterDelete],
  },
  indexes: [{ fields: ['academicYear', 'slug'], unique: true }],
  fields: [
    {
      name: 'title',
      label: 'Titel',
      admin: { placeholder: 'Titel van het bericht' },
      type: 'text',
      required: true,
      validate: validateUniqueTitle,
    },
    {
      name: 'academicYear',
      label: 'Chirojaar',
      type: 'text',
      required: true,
      index: true,
      admin: { readOnly: true, hidden: true },
      hooks: {
        beforeValidate: [
          ({ value, data, originalDoc }) => {
            const date = data?.date ?? originalDoc?.date
            return date ? getAcademicYear(new Date(date)) : value
          },
        ],
      },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      admin: { readOnly: true, hidden: true },
      hooks: {
        beforeValidate: [
          ({ value, data, originalDoc }) => {
            const title = data?.title ?? originalDoc?.title
            return title ? slugify(title) : value
          },
        ],
      },
    },
    {
      name: 'date',
      label: 'Datum',
      admin: {
        placeholder: 'Datum van het bericht',
        date: { pickerAppearance: 'dayOnly', displayFormat: 'dd/MM/yyyy' },
      },
      type: 'date',
      required: true,
    },
    {
      name: 'image',
      label: 'Afbeelding',
      type: 'upload',
      required: true,
      relationTo: 'media',
      filterOptions: () => {
        return {
          mimeType: { contains: 'image' },
        }
      },
    },
    {
      name: 'links',
      label: 'Links',
      labels: { plural: 'Links', singular: 'Link' },
      type: 'array',
      minRows: 1,
      maxRows: 2,
      fields: [
        ...LinkFields,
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
      ],
    },
    {
      name: 'content',
      label: 'Content',
      type: 'richText',
      editor: createEditor([
        BoldFeature(),
        ItalicFeature(),
        linkFeature,
        OrderedListFeature(),
        UnorderedListFeature(),
        FixedToolbarFeature(),
      ]),
      required: true,
    },
  ],
}
