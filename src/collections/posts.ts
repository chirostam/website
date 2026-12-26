import type { CollectionConfig } from 'payload'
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
  fields: [
    {
      name: 'title',
      label: 'Titel',
      admin: { placeholder: 'Title van het bericht' },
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
            if (
              !data?.title ||
              typeof data?.title !== 'string' ||
              !data?.date ||
              typeof data?.date !== 'string'
            )
              return value
            return slugify(`${data.title}-${getAcademicYear(new Date(data.date))}`)
          },
        ],
      },
    },
    {
      name: 'date',
      label: 'Datum',
      admin: { placeholder: 'Datum van het bericht' },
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
