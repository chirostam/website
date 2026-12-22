import { Page } from '@/lib/pages'
import { getPage } from '@/repositories/pages'
import { TermsAndCondition as TermsAndConditionsType } from '@/payload-types'
import Element from '@/components/element/element'
import Text from '@/components/text'
import Link from '@/components/link'
import { Metadata } from 'next'
import { RichText } from '@/components/rich-text'
import { displayUrl, formatDate } from '@/lib/format'

export const metadata: Metadata = { title: 'Algemene voorwaarden' }

export default async function TermsAndConditionsPage() {
  const page = (await getPage(Page.TERMS_AND_CONDITIONS)) as TermsAndConditionsType

  return (
    <>
      <Element title="Algemene voorwaarden">
        <Text>
          Versie {page.version} · Laatst gewijzigd op{' '}
          {formatDate(new Date(page.lastModified) ?? new Date())}
        </Text>
      </Element>

      <Element title="Artikel 1 - Identiteit van de ondernemer">
        <Text>
          <span className='font-bold'>Naam:</span> {page.identity.name ?? 'Naam'}
        </Text>
        <Text>
          <span className='font-bold'>Adres:</span> {page.identity.address ?? 'Adres'}
        </Text>
        {page.identity.phone && (
          <Text>
            <span className='font-bold'>Telefoonnummer:</span> {page.identity.phone}
            {page.identity.phoneAvailability && ` (${page.identity.phoneAvailability})`}
          </Text>
        )}
        <Text>
          <span className='font-bold'>E-mailadres:</span>{' '}
          <Link href={`mailto:${page.identity.email}`}>{page.identity.email ?? 'Emailadres'}</Link>
        </Text>
        {page.identity.website && (
          <Text>
            <span className='font-bold'>Website:</span>{' '}
            <Link href={page.identity.website}>
              {displayUrl(page.identity.website)}
            </Link>
          </Text>
        )}
        {page.identity.bankAccount && (
          <Text>
            <span className='font-bold'>Rekeningnummer (IBAN):</span> {page.identity.bankAccount}
          </Text>
        )}{' '}
      </Element>

      {page.articles.length <= 0 ? (
        <Text>Geen artikels gevonden...</Text>
      ) : (
        page.articles.map((article, index) => (
          <Element key={`article-${index}`} title={`Artikel ${index + 2} - ${article.title}`}>
            <RichText data={article.content} />
          </Element>
        ))
      )}
    </>
  )
}
