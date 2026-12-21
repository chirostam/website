import { Page } from '@/lib/pages'
import { getPage } from '@/repositories/pages'
import { TermsAndCondition as TermsAndConditionsType } from '@/payload-types'
import Element from '@/components/element/element'
import Text from '@/components/text'
import Link from '@/components/link'
import { Metadata } from 'next'
import { RichText } from '@/components/rich-text'
import { formatDate } from '@/lib/format'

export const metadata: Metadata = { title: 'Algemene voorwaarden' }

function normalizeWebsiteHref(website: string): string {
  const trimmed = website.trim()
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed
  }
  return `https://${trimmed}`
}

export default async function TermsAndConditionsPage() {
  const page = (await getPage(Page.TERMS_AND_CONDITIONS)) as TermsAndConditionsType

  const { identity, articles = [] } = page

  return (
    <>
      <Element title="Algemene voorwaarden">
        <Text>
          Versie {page.version} · Laatst gewijzigd op{' '}
          {formatDate(new Date(page.lastModified ?? Date.now()))}
        </Text>
      </Element>

      <Element title="Artikel 1 - Identiteit van de ondernemer">
        <Text>Naam: {identity.name ?? 'Naam'}</Text>
        <Text>Adres: {identity.address ?? 'Adres'}</Text>
        {identity.phone && (
          <Text>
            Telefoonnummer: {identity.phone}
            {identity.phoneAvailability && ` (${identity.phoneAvailability})`}
          </Text>
        )}
        <Text>
          E-mailadres:{' '}
          <Link href={`mailto:${identity.email}`}>{identity.email ?? 'Emailadres'}</Link>
        </Text>
        {identity.website && (
          <Text>
            Website:{' '}
            <Link href={normalizeWebsiteHref(identity.website)}>{identity.website}</Link>
          </Text>
        )}
        {identity.bankAccount && (
          <Text>Rekeningnummer (IBAN): {identity.bankAccount}</Text>
        )}
      </Element>

      {articles.length <= 0 ? (
        <Text>Geen artikels gevonden...</Text>
      ) : (
        articles.map((article, index) => (
          <Element key={`article-${index}`} title={`Artikel ${index + 2} - ${article.title}`}>
            <RichText data={article.content} />
          </Element>
        ))
      )}
    </>
  )
}
