import { HasRole } from '@/access/has-roles'
import { createEditor, linkFeature } from '@/fields/editor'
import { LinkFields } from '@/fields/link'
import { Group } from '@/lib/groups'
import { Role } from '@/lib/roles'
import { RevalidatePageGlobal } from '@/revalidate/pages'
import {
  BoldFeature,
  FixedToolbarFeature,
  ItalicFeature,
  OrderedListFeature,
  UnorderedListFeature,
} from '@payloadcms/richtext-lexical'
import type { GlobalConfig } from 'payload'

export const HomePageGlobal: GlobalConfig = {
  slug: 'homePage',
  label: 'Home',
  admin: {
    group: Group.PAGES,
    description: 'Dit is de eerste pagina dat gebruikers te zien krijgen',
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
      name: 'hero',
      label: 'Hero',
      admin: {
        description: 'De hero sectie aan de bovenkant van de homepagina',
      },
      type: 'group',
      fields: [
        {
          name: 'title',
          label: 'Titel',
          type: 'text',
          defaultValue: 'Chiro Stam',
          admin: { placeholder: 'Chiro Stam' },
          required: true,
        },
        {
          name: 'description',
          label: 'Beschrijving',
          type: 'textarea',
          defaultValue: 'Plezier, avontuur, vrienden, spelletjes en vooral ‘(st)ambiance’!',
          admin: {
            placeholder: 'Plezier, avontuur, vrienden, spelletjes en vooral ‘(st)ambiance’!',
          },
          required: true,
          minLength: 8,
          maxLength: 128,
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
          name: 'links',
          label: 'Links',
          labels: { plural: 'Links', singular: 'Link' },
          type: 'array',
          minRows: 1,
          maxRows: 2,
          fields: LinkFields,
        },
      ],
    },
    {
      name: 'postsCount',
      label: 'Hoeveel berichten?',
      admin: {
        description: 'Hoeveel berichten worden er op de homepagina getoont?',
      },
      type: 'number',
      min: 3,
      max: 9,
      required: true,
      defaultValue: 3,
    },
    {
      name: 'whatAreWe',
      label: 'Wat is Chiro Stam?',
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
    {
      name: 'activities',
      label: 'Activiteiten',
      labels: { plural: 'Activiteiten', singular: 'Activiteit' },
      admin: {
        description:
          'Dit zijn enkel publieke activeiten, activeiten voor leden moeten enkel op Stamhoofd staan',
      },
      type: 'array',
      fields: [
        {
          name: 'info',
          label: 'Informatie',
          type: 'group',
          fields: [
            {
              name: 'title',
              label: 'Titel',
              type: 'text',
              required: true,
              minLength: 4,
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
              type: 'textarea',
              required: true,
              minLength: 8,
              maxLength: 128,
            },
          ],
        },
        {
          name: 'link',
          label: 'Link',
          labels: { singular: 'Link', plural: 'Links' },
          admin: {
            description: 'Link naar het formulier of een relevante pagina',
          },
          type: 'array',
          maxRows: 1,
          fields: LinkFields,
        },
      ],
    },
  ],
}
