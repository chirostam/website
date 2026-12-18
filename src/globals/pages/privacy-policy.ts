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

const purposesField = (name: string, description: string): Field => ({
  name,
  label: 'Doeleinden en rechtsgronden',
  labels: { plural: 'Doeleinden en rechtsgronden', singular: 'Doeleinde en rechtsgrond' },
  type: 'array',
  required: true,
  minRows: 1,
  maxRows: 12,
  admin: { description },
  fields: [
    {
      name: 'purpose',
      label: 'Doeleinde',
      type: 'textarea',
      minLength: 4,
      maxLength: 128,
      required: true,
      admin: {
        placeholder: 'Om te kunnen deelnemen aan de activiteiten van Chiro Stam',
      },
    },
    {
      name: 'basis',
      label: 'Rechtsgrond',
      type: 'textarea',
      minLength: 4,
      maxLength: 128,
      required: true,
      admin: {
        placeholder: 'Uitvoering overeenkomst, Wettelijke verplichting, Gerechtvaardigd belang',
      },
    },
  ],
})

export const PrivacyPageGlobal: GlobalConfig = {
  slug: 'privacyPolicy',
  label: 'Privacyverklaring',
  admin: {
    group: Group.ADMIN,
    description:
      'De privacyverklaring van Chiro Stam: welke persoonsgegevens we verwerken, waarom, en welke rechten leden en ouders hebben. Het is heel belangrijk dat deze informatie correct is en we deze informatie up to date houden.',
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

    richTextField(
      'introduction',
      'Introductie',
      'Uitleg over deze privacyverklaring, de toepasselijke regelgeving (AVG) en onze beloftes (doelbinding, minimale gegevens, toestemming, beveiliging, geen doorgifte tenzij nodig, respect voor uw rechten)',
    ),

    richTextField(
      'responsibility',
      'Verantwoordelijkheid',
      'Chiro Stam is verantwoordelijke voor de verwerking, en verwerker voor Chirojeugd Vlaanderen, dat verantwoordelijk is voor de gegevens die aan ons gevraagd worden',
    ),

    {
      name: 'contact',
      label: 'Contactgegevens',
      labels: { plural: 'Contactgegevens', singular: 'Contactgegevens' },
      type: 'array',
      required: true,
      minRows: 1,
      maxRows: 6,
      admin: {
        description:
          'Contactgegevens van Chiro Stam en Chirojeugd Vlaanderen voor vragen over de verwerking van gegevens',
      },
      fields: [
        {
          name: 'name',
          label: 'Naam',
          type: 'text',
          minLength: 4,
          maxLength: 32,
          required: true,
        },
        {
          name: 'address',
          label: 'Adres',
          type: 'textarea',
          admin: {
            placeholder: 'Amedeus Stockmanslei 121 Mortsel',
          },
          required: true,
          minLength: 4,
          maxLength: 128,
        },
        {
          name: 'email',
          label: 'Email',
          type: 'email',
          required: true,
        },
      ],
    },

    {
      name: 'legalBasis',
      label: 'Doeleinden en rechtsgronden',
      type: 'group',
      fields: [
        richTextField(
          'introduction',
          'Introductie Chiro Stam',
          'Inleidende zin voor de doeleinden en rechtsgronden van Chiro Stam',
        ),
        purposesField('basis', 'Doeleinden en rechtsgronden van Chiro Stam'),
        richTextField(
          'whatData',
          'Welke data',
          "Welke data kunnen we opvragen en opslaan? (identiteit, contact, persoonlijke kenmerken, Chirowerking, gezondheid, foto's)",
        ),
        richTextField(
          'consent',
          'Toestemming',
          'Bv. dat ouders / wettelijk vertegenwoordigers met de inschrijving toestemming geven voor de verwerking van de gegevens van het kind',
        ),

        richTextField(
          'federationIntroduction',
          'Introductie Chirojeugd Vlaanderen',
          'Inleidende zin voor de doeleinden en rechtsgronden van Chirojeugd Vlaanderen',
        ),
        purposesField('federationBasis', 'Doeleinden en rechtsgronden van Chirojeugd Vlaanderen'),
      ],
    },

    {
      name: 'thirdParties',
      label: 'Verstrekking aan derden',
      type: 'group',
      fields: [
        richTextField(
          'introduction',
          'Introductie',
          'Wanneer we gegevens aan derde partijen mogen verstrekken',
        ),
        {
          name: 'providers',
          label: 'Derde partijen',
          labels: { plural: 'Derde partijen', singular: 'Derde partij' },
          type: 'array',
          required: true,
          minRows: 0,
          maxRows: 12,
          fields: [
            {
              name: 'usage',
              label: 'Waarvoor',
              type: 'text',
              required: true,
              maxLength: 128,
              admin: {
                placeholder: 'Het opslaan van gegevens die we nodig hebben voor onze werking',
              },
            },
            {
              name: 'provider',
              label: 'Partij',
              type: 'text',
              required: true,
              maxLength: 64,
              admin: { placeholder: 'Google Drive' },
            },
          ],
        },
        richTextField(
          'authorities',
          'Overheid',
          'Bv. dat een lokale overheid gegevens kan opvragen binnen het kader van een subsidie- en/of veiligheidsreglement',
        ),
        richTextField(
          'safeguards',
          'Waarborgen',
          'Verwerkersovereenkomsten, beveiligingsafspraken en de belofte dat er geen gegevens worden doorgegeven buiten de EU',
        ),
      ],
    },

    richTextField('retention', 'Bewaartermijn', 'Hoe lang we persoonsgegevens bewaren'),

    {
      name: 'security',
      label: 'Beveiliging van de gegevens',
      type: 'group',
      fields: [
        richTextField(
          'introduction',
          'Introductie',
          'Algemene uitleg over de maatregelen tegen onrechtmatige verwerking',
        ),
        {
          name: 'measures',
          label: 'Maatregelen',
          labels: { plural: 'Maatregelen', singular: 'Maatregel' },
          type: 'array',
          required: true,
          minRows: 1,
          maxRows: 12,
          admin: {
            description:
              'Bv. Groepsadministratieportaal met persoonlijke login, afspraken binnen de leidingsploeg, medische steekkaarten op papier in een aparte map, digitale lijsten enkel toegankelijk voor bevoegden',
          },
          fields: [
            {
              name: 'title',
              label: 'Titel',
              type: 'text',
              maxLength: 64,
              admin: { description: 'Optioneel korte titel van de maatregel' },
            },
            {
              name: 'description',
              label: 'Beschrijving',
              type: 'textarea',
              required: true,
              minLength: 4,
              maxLength: 512,
            },
          ],
        },
      ],
    },

    richTextField(
      'rights',
      'Uw rechten',
      'Recht op inzage, correctie en verwijdering, en hoe correcties tussen Chiro Stam en Chirojeugd Vlaanderen worden doorgegeven',
    ),

    {
      name: 'complaints',
      label: 'Klachten',
      type: 'group',
      fields: [
        richTextField(
          'introduction',
          'Introductie',
          'Wie u kunt contacteren bij een klacht (Chiro Stam of het aanspreekpunt Privacy van Chirojeugd Vlaanderen)',
        ),
        {
          type: 'row',
          fields: [
            {
              name: 'authorityName',
              label: 'Toezichthoudende autoriteit',
              type: 'text',
              required: true,
              defaultValue: 'Gegevensbeschermingsautoriteit',
              admin: { width: '50%' },
            },
            {
              name: 'authorityUrl',
              label: 'Link klachtenformulier',
              type: 'text',
              required: true,
              defaultValue: 'https://www.gegevensbeschermingsautoriteit.be/verzoek-klacht-indienen',
              admin: { width: '50%' },
            },
          ],
        },
      ],
    },

    richTextField(
      'changes',
      'Wijziging privacyverklaring',
      'Hoe wijzigingen aan deze privacyverklaring worden aangekondigd (bv. via mail)',
    ),
  ],
}
