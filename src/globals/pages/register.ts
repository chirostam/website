import { HasRole } from '@/access/has-roles'
import { createEditor } from '@/fields/editor'
import { LinkFields } from '@/fields/link'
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

export const RegisterPageGlobal: GlobalConfig = {
  slug: 'registerPage',
  label: 'Inschrijven',
  admin: {
    group: Group.PAGES,
    description: 'Dit is een pagina met informatie over de inschrijvingen van Chiro Stam',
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
      name: 'register',
      label: 'Inschrijven',
      type: 'group',
      required: true,
      fields: [
        {
          name: 'info',
          label: 'Informatie',
          admin: {
            description: 'Schrijf hier wat uitleg voor leden die zich willen inschrijven',
          },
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
          name: 'memberCost',
          label: 'Verdeling van het lidgeld',
          labels: { plural: 'Onderdelen', singular: 'Onderdeel' },
          type: 'array',
          required: true,
          minRows: 1,
          fields: [
            {
              name: 'purpose',
              label: 'Doel',
              type: 'text',
              admin: { placeholder: "Doel van het stuk lidgeld" },
              minLength: 8,
              maxLength: 64,
              required: true,
            },
            {
              name: 'amount',
              label: 'Euro',
              type: 'number',
              admin: { placeholder: "Over hoeveel euro gaat het?" },
              min: 1,
              max: 220,
              required: true,
            },
          ],
        },
      ],
    },
    {
      name: "financial",
      type: "group",
      admin: {
        description: 'Schrijf hier wat uitleg over terugbetalingen via de Mutualiteit, ...',
      },
      fields: [
        {
          name: 'info',
          label: 'Informatie',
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
      ]
    },
    {
      name: 'uniform',
      type: 'group',
      admin: {
        description: 'Schrijf hier wat uitleg over het Chiro uniform',
      },
      fields: [
        {
          name: 'info',
          label: 'Informatie',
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
          name: 'optionsInOurShop',
          label: 'Opties in ons winkeltje',
          labels: { plural: 'Opties', singular: 'Optie' },
          type: 'array',
          required: true,
          minRows: 1,
          fields: [
            {
              name: 'name',
              label: 'Naam Uniformstuk',
              type: 'text',
              minLength: 8,
              maxLength: 64,
              required: true,
            },
            {
              name: 'amount',
              label: 'Euro',
              type: 'number',
              min: 1,
              max: 220,
              required: true,
            },
            {
              name: 'secondHand',
              label: 'Tweedehands?',
              type: 'checkbox',
            },
          ],
        },
      ],
    },
  ],
}
