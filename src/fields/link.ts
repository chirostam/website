import { INTERNAL_PAGES } from '@/lib/pages'
import type { Field, TextFieldSingleValidation } from 'payload'
import type { Post } from '@/payload-types'

export const LINK_TYPES = [
  { label: 'Interne pagina', value: 'internal' },
  { label: 'Intern bericht', value: 'post' },
  { label: 'Externe link', value: 'external' },
  { label: 'E-mailadres', value: 'email' },
  { label: 'Telefoonnummer', value: 'phone' },
] as const

export type InternalPage = (typeof INTERNAL_PAGES)[number]['value']
export type LinkType = (typeof LINK_TYPES)[number]['value']

export type LinkValue = {
  title: string
  type: LinkType
  page?: InternalPage | null
  post?: Post | Post['id'] | null
  anchor?: string | null
  url?: string | null
  email?: string | null
  phone?: string | null
}

const isType = (type: LinkType) => (_: unknown, siblingData: Partial<LinkValue>) =>
  siblingData?.type === type

export const ValidatePhone: TextFieldSingleValidation = (value) => {
  const phone = value?.trim()
  if (!phone) return 'Telefoonnummer is verplicht'

  const normalized = phone.replace(/[\s./()-]/g, '')

  return /^(?:\+32|0032|0)(?:[1-9]\d{7}|4\d{8})$/.test(normalized) || 'Ongeldig telefoonnummer'
}

export const LinkFields: Field[] = [
  {
    name: 'title',
    label: 'Titel',
    type: 'text',
    admin: { placeholder: 'Titel van de link' },
    required: true,
    minLength: 4,
    maxLength: 32,
  },
  {
    name: 'type',
    label: 'Type link',
    type: 'select',
    required: true,
    defaultValue: 'internal',
    options: [...LINK_TYPES],
  },
  {
    name: 'page',
    label: 'Pagina',
    type: 'select',
    required: true,
    options: [...INTERNAL_PAGES],
    admin: { condition: isType('internal') },
  },
  {
    name: 'post',
    label: 'Bericht',
    type: 'relationship',
    relationTo: 'posts',
    required: true,
    admin: { condition: isType('post') },
  },
  {
    name: 'anchor',
    label: 'Anker',
    type: 'text',
    admin: {
      description: 'Optioneel: scrol naar een onderdeel van de pagina, bv. #onze-werking',
      placeholder: '#id-van-element',
      condition: isType('internal'),
    },
    validate: (
      value: string | null | undefined,
      { siblingData }: { siblingData: Partial<LinkValue> },
    ) => {
      if (siblingData?.type !== 'internal') return true
      if (!value) return true
      return (
        /^#[A-Za-z][\w-]*$/.test(value) ||
        'Anker moet beginnen met # gevolgd door een id, bv. #onze-werking'
      )
    },
    hooks: {
      beforeValidate: [
        ({ value }) => {
          if (typeof value !== 'string') return value
          const trimmed = value.trim()
          return trimmed && !trimmed.startsWith('#') ? `#${trimmed}` : trimmed
        },
      ],
    },
  },
  {
    name: 'url',
    label: 'URL',
    type: 'text',
    required: true,
    admin: {
      description: 'Volledige URL, bv. https://voorbeeld.be',
      condition: isType('external'),
      placeholder: 'https://chirostam.com',
    },
  },
  {
    name: 'email',
    label: 'E-mailadres',
    type: 'email',
    required: true,
    admin: { condition: isType('email'), placeholder: 'contact@chirostam.com' },
  },
  {
    name: 'phone',
    label: 'Telefoonnummer',
    type: 'text',
    required: true,
    admin: {
      description: 'Bv. +32 000 00 00 00',
      placeholder: '+32 000 00 00 00',
      condition: isType('phone'),
    },
    validate: ValidatePhone,
  },
]

export const linkToHref = (link: LinkValue): string => {
  switch (link.type) {
    case 'internal':
      return `${link.page ?? '/'}${link.anchor ?? ''}`
    case 'post': {
      if (!link.post || typeof link.post !== 'object') return '#'
      return `/berichten/${link.post.academicYear}/${link.post.slug}`
    }
    case 'external':
      return link.url ?? '#'
    case 'email':
      return `mailto:${link.email ?? ''}`
    case 'phone':
      return `tel:${(link.phone ?? '').replace(/[^\d+]/g, '')}`
  }
}
