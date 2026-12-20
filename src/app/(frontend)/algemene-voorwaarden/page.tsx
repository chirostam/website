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

export default async function TermsAndConditionsPage() {
  const page = (await getPage(Page.TERMS_AND_CONDITIONS)) as TermsAndConditionsType

  const lastModified = new Date(page.lastModified).toLocaleDateString('nl-BE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })

  const { identity, withdrawalForm } = page
  const form = typeof withdrawalForm === 'object' ? withdrawalForm : null

  return (
    <>
      <Element title="Algemene voorwaarden">
        <Text>
          Versie {page.version} · Laatst gewijzigd op {formatDate(new Date(page.lastModified ?? Date.now()))}
        </Text>
      </Element>

      <Element title="Artikel 1 - Definities">
        <Text>{page.definitions.introduction}</Text>
        {page.definitions.items.length <= 0 ? (
          <Text>Geen definities gevonden...</Text>
        ) : (
          <ol className="list-decimal pl-6">
            {page.definitions.items.map((item, index) => (
              <li key={`definition-${index}`}>
                <strong>{item.term}</strong>: {item.definition}
              </li>
            ))}
          </ol>
        )}
      </Element>

      <Element title="Artikel 2 - Identiteit van de ondernemer">
        <Text>Naam: {identity.name ?? "Naam"}</Text>
        <Text>Adres: {identity.address ?? "Adres"}</Text>
        {identity.phone && (
          <Text>
            Telefoonnummer: {identity.phone ?? "Telefoonnummer"}
            {identity.phoneAvailability && ` (${identity.phoneAvailability ?? "Wanneer"})`}
          </Text>
        )}
        <Text>
          E-mailadres: <Link href={`mailto:${identity.email}`}>{identity.email ?? "Emailadres"}</Link>
        </Text>
      </Element>

      {page.articles.length <= 0 ? (
        <Text>Geen artikels gevonden...</Text>
      ) : (
        page.articles.map((article, index) => (
          <Element key={`article-${index}`} title={`Artikel ${index + 3} - ${article.title}`}>
            <RichText data={article.content} />
          </Element>
        ))
      )}

      {form?.url && (
        <Element title="Modelformulier voor herroeping">
          <Text>
            <Link href={form.url}>Download het modelformulier voor herroeping (pdf)</Link>
          </Text>
        </Element>
      )}
    </>
  )
}
