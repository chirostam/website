import { HasRole } from '@/access/has-roles'
import { Group } from '@/lib/groups'
import { Role } from '@/lib/roles'
import type { Field, GlobalConfig } from 'payload'
import {
  BoldFeature,
  FixedToolbarFeature,
  ItalicFeature,
  LinkFeature,
  OrderedListFeature,
  UnorderedListFeature,
} from '@payloadcms/richtext-lexical'
import { createEditor } from '@/fields/editor'
import { RevalidatePageGlobal } from '@/revalidate/pages'

const createRichEditor = () =>
  createEditor([
    BoldFeature(),
    ItalicFeature(),
    LinkFeature({ disableAutoLinks: true }),
    OrderedListFeature(),
    UnorderedListFeature(),
    FixedToolbarFeature(),
  ])

const richTextField = (name: string, label: string, description?: string): Field => ({
  name,
  label,
  type: 'richText',
  editor: createRichEditor(),
  required: true,
  admin: description ? { description } : undefined,
})

export const TermsPageGlobal: GlobalConfig = {
  slug: 'termsAndConditions',
  label: 'Algemene voorwaarden',
  admin: {
    group: Group.ADMIN,
    description:
      'De algemene voorwaarden van Chiro Stam: de afspraken die gelden bij inschrijvingen, bestellingen en betalingen. Artikel 1 (identiteit) heeft een vaste plaats, de overige artikels volgen in de volgorde waarin ze hieronder staan.',
  },
  access: {
    read: () => true,
    update: HasRole(Role.ADMIN),
  },
  hooks: {
    afterChange: [RevalidatePageGlobal],
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'version',
          label: 'Versie',
          type: 'text',
          required: true,
          defaultValue: '1.0',
          maxLength: 16,
          admin: { width: '50%', description: 'Bv. 1.0' },
        },
        {
          name: 'lastModified',
          label: 'Laatst gewijzigd op',
          type: 'date',
          required: true,
          admin: {
            width: '50%',
            date: { pickerAppearance: 'dayOnly', displayFormat: 'dd/MM/yyyy' },
          },
        },
      ],
    },

    {
      name: 'identity',
      label: 'Artikel 1 - Identiteit van de ondernemer',
      type: 'group',
      admin: {
        description: 'Gegevens van Chiro Stam.',
      },
      fields: [
        {
          name: 'name',
          label: 'Naam',
          type: 'text',
          required: true,
          maxLength: 64,
          admin: {
            description: 'Statutaire naam, eventueel aangevuld met handelsnaam',
            placeholder: 'Chiro Stam',
          },
        },
        {
          name: 'address',
          label: 'Adres',
          type: 'textarea',
          required: true,
          minLength: 4,
          maxLength: 128,
          admin: { placeholder: 'Amedeus Stockmanslei 121 Mortsel' },
        },
        {
          type: 'row',
          fields: [
            {
              name: 'email',
              label: 'E-mailadres',
              type: 'email',
              required: true,
              admin: { width: '50%', placeholder: 'contact@chirostam.com' },
            },
            {
              name: 'phone',
              label: 'Telefoonnummer',
              type: 'text',
              maxLength: 32,
              admin: { width: '50%' },
            },
          ],
        },
        {
          name: 'phoneAvailability',
          label: 'Bereikbaarheid per telefoon',
          type: 'text',
          maxLength: 128,
          admin: {
            description: 'Tijdstip(pen) waarop de ondernemer telefonisch te bereiken is',
            placeholder: 'Elke zondag tussen 14u en 17u',
          },
        },
        {
          type: 'row',
          fields: [
            {
              name: 'website',
              label: 'Website',
              type: 'text',
              maxLength: 128,
              admin: {
                width: '50%',
                placeholder: 'https://www.chirostam.be',
              },
            },
            {
              name: 'bankAccount',
              label: 'Rekeningnummer (IBAN)',
              type: 'text',
              maxLength: 34,
              admin: {
                width: '50%',
                placeholder: 'BE00 0000 0000 0000',
              },
            },
          ],
        },
      ],
    },

    {
      name: 'articles',
      label: 'Artikels',
      labels: { plural: 'Artikels', singular: 'Artikel' },
      type: 'array',
      required: true,
      minRows: 1,
      maxRows: 40,
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: 'title',
          label: 'Titel',
          type: 'text',
          required: true,
          maxLength: 96,
          admin: { placeholder: 'Toepasselijkheid' },
        },
        richTextField(
          'content',
          'Inhoud',
          'Gebruik een genummerde lijst voor de leden van het artikel en een opsomming voor de punten binnen een lid',
        ),
      ],
    },
  ],
}
