import { Page } from '@/lib/pages'
import { getPage } from '@/repositories/pages'
import { PrivacyPolicy as PrivacyPolicyType } from '@/payload-types'
import Element from '@/components/element/element'
import Text from '@/components/text'
import Link from '@/components/link'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { RichTextConverters } from '@/components/rich-text'
import { Header } from '@/components/table/header'
import { Cell } from '@/components/table/cell'
import { Row } from '@/components/table/row'
import { Width } from '@/components/table/width'
import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Privacyverklaring' }

type Purpose = { purpose: string; basis: string; id?: string | null }

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg font-bold text-slate-700">{children}</h3>
}

function PurposesTable({ purposes }: { purposes: Purpose[] }) {
  return (
    <table>
      <thead>
        <tr>
          <Header width={Width.BIG}>Doeleinde</Header>
          <Header width={Width.SMALL}>Rechtsgrond</Header>
        </tr>
      </thead>
      <tbody>
        {purposes.map((item, index) => (
          <Row key={`purpose-row-${index}`}>
            <Cell width={Width.BIG}>{item.purpose}</Cell>
            <Cell width={Width.SMALL}>{item.basis}</Cell>
          </Row>
        ))}
      </tbody>
    </table>
  )
}

export default async function PrivacyPolicyPage() {
  const page = (await getPage(Page.PRIVACY_POLICY)) as PrivacyPolicyType

  const lastModified = new Date(page.lastModified).toLocaleDateString('nl-BE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })

  return (
    <>
      <Element title="Privacyverklaring">
        <Text>
          Versie {page.version} · Laatst gewijzigd op {lastModified}
        </Text>
        <RichText data={page.introduction} converters={RichTextConverters} />
      </Element>

      <Element title="Verantwoordelijkheid">
        <RichText data={page.responsibility} converters={RichTextConverters} />
      </Element>

      <Element title="Contactgegevens">
        {page.contact.map((contact, index) => (
          <div key={`contact-${index}`}>
            <SectionTitle>{contact.name}</SectionTitle>
            <Text>{contact.address}</Text>
            <Text>
              <Link href={`mailto:${contact.email}`}>{contact.email}</Link>
            </Text>
          </div>
        ))}
      </Element>

      <Element title="Doeleinden en rechtsgronden">
        <SectionTitle>Chiro Stam</SectionTitle>
        <RichText data={page.legalBasis.introduction} converters={RichTextConverters} />
        <PurposesTable purposes={page.legalBasis.basis} />

        <SectionTitle>Welke gegevens verwerken we?</SectionTitle>
        <RichText data={page.legalBasis.whatData} converters={RichTextConverters} />

        <SectionTitle>Toestemming</SectionTitle>
        <RichText data={page.legalBasis.consent} converters={RichTextConverters} />

        <SectionTitle>Chirojeugd Vlaanderen</SectionTitle>
        <RichText data={page.legalBasis.federationIntroduction} converters={RichTextConverters} />
        <PurposesTable purposes={page.legalBasis.federationBasis} />
      </Element>

      <Element title="Verstrekking aan derden">
        <RichText data={page.thirdParties.introduction} converters={RichTextConverters} />

        {page.thirdParties.providers && page.thirdParties.providers.length > 0 && (
          <table>
            <thead>
              <tr>
                <Header width={Width.SMALL}>Partij</Header>
                <Header width={Width.BIG}>Waarvoor</Header>
              </tr>
            </thead>
            <tbody>
              {page.thirdParties.providers.map((provider, index) => (
                <Row key={`provider-row-${index}`}>
                  <Cell width={Width.SMALL}>{provider.provider}</Cell>
                  <Cell width={Width.BIG}>{provider.usage}</Cell>
                </Row>
              ))}
            </tbody>
          </table>
        )}

        <SectionTitle>Overheid</SectionTitle>
        <RichText data={page.thirdParties.authorities} converters={RichTextConverters} />

        <SectionTitle>Waarborgen</SectionTitle>
        <RichText data={page.thirdParties.safeguards} converters={RichTextConverters} />
      </Element>

      <Element title="Bewaartermijn">
        <RichText data={page.retention} converters={RichTextConverters} />
      </Element>

      <Element title="Beveiliging van de gegevens">
        <RichText data={page.security.introduction} converters={RichTextConverters} />

        <ul className="list-disc pl-6">
          {page.security.measures.map((measure, index) => (
            <li key={`measure-${index}`}>
              {measure.title && <strong>{measure.title}: </strong>}
              {measure.description}
            </li>
          ))}
        </ul>
      </Element>

      <Element title="Uw rechten">
        <RichText data={page.rights} converters={RichTextConverters} />
      </Element>

      <Element title="Klachten">
        <RichText data={page.complaints.introduction} converters={RichTextConverters} />
        <Text>
          Toezichthoudende autoriteit:{' '}
          <Link href={page.complaints.authorityUrl}>{page.complaints.authorityName}</Link>
        </Text>
      </Element>

      <Element title="Wijziging privacyverklaring">
        <RichText data={page.changes} converters={RichTextConverters} />
      </Element>
    </>
  )
}
