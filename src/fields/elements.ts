import { Field } from 'payload'
import { createEditor } from '@/fields/editor'
import {
  BoldFeature,
  FixedToolbarFeature,
  ItalicFeature,
  LinkFeature,
  OrderedListFeature,
  UnorderedListFeature,
} from '@payloadcms/richtext-lexical'

export const Elements: Field = {
  name: 'elements',
  type: 'array',
  label: 'Elementen',
  labels: { singular: 'Element', plural: 'Elementen' },
  required: true,
  fields: [
    {
      name: 'title',
      label: 'Titel',
      admin: {
        placeholder: "Titel van het element",
      },
      type: 'text',
      required: true,
    },
    {
      name: 'image',
      label: 'Afbeelding',
      type: 'upload',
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
        LinkFeature({ disableAutoLinks: true }),
        OrderedListFeature(),
        UnorderedListFeature(),
        FixedToolbarFeature(),
      ]),
      required: true,
    },
  ],
}
