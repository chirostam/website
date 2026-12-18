import type { CollectionConfig } from 'payload'
import { Group } from '@/lib/groups'
import { createEditor } from '@/fields/editor'
import {
  BoldFeature,
  FixedToolbarFeature,
  ItalicFeature,
  LinkFeature,
  OrderedListFeature,
  UnorderedListFeature,
} from '@payloadcms/richtext-lexical'
import { slugify } from '@/lib/slugify'
import { HasRole } from '@/access/has-roles'
import { Role } from '@/lib/roles'
import { RevalidatePostsAfterChange, RevalidatePostsAfterDelete } from '@/revalidate/posts'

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
      name: 'date',
      label: 'Datum',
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
      name: 'content',
      label: 'Content',
      type: 'richText',
      editor: createEditor([
        BoldFeature(),
        ItalicFeature(),
        LinkFeature(),
        OrderedListFeature(),
        UnorderedListFeature(),
        FixedToolbarFeature(),
      ]),
      required: true,
    },
  ],
}
