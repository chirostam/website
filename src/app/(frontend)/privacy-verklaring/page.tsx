import { Page } from '@/lib/pages'
import { getPage } from '@/repositories/pages'
import { PrivacyPolicy as PrivacyPolicyType } from '@/payload-types'
import Element from '@/components/element/element'
import Text from '@/components/text'
import Link from '@/components/link'
import { Header } from '@/components/table/header'
import { Cell } from '@/components/table/cell'
import { Row } from '@/components/table/row'
import { Width } from '@/components/table/width'
import { Metadata } from 'next'
import { RichText } from '@/components/rich-text'
import Title from '@/components/title'

export const metadata: Metadata = { title: 'Privacyverklaring' }

type Purpose = { purpose: string; basis: string; id?: string | null }
type Provider = { provider: string; usage: string; id?: string | null }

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
        {purposes.length > 0
          ? purposes.map((item, index) => (
              <Row key={`purpose-row-${index}`}>
                <Cell width={Width.BIG}>{item.purpose}</Cell>
                <Cell width={Width.SMALL}>{item.basis}</Cell>
              </Row>
            ))
          : Array.from({ length: 2 }).map((_, index) => (
              <Row key={`purpose-row-${index}`}>
                <Cell width={Width.BIG}>Geen doeleinde gevonden</Cell>
                <Cell width={Width.SMALL}>Geen rechtsgrond gevonden</Cell>
              </Row>
            ))}
      </tbody>
    </table>
  )
}

function ProvidersTable({ providers }: { providers: Provider[] }) {
  return (
    <table>
      <thead>
        <tr>
          <Header width={Width.SMALL}>Partij</Header>
          <Header width={Width.BIG}>Waarvoor</Header>
        </tr>
      </thead>
      <tbody>
        {providers.length > 0
          ? providers.map((provider, index) => (
              <Row key={`provider-row-${index}`}>
                <Cell width={Width.SMALL}>{provider.provider}</Cell>
                <Cell width={Width.BIG}>{provider.usage}</Cell>
              </Row>
            ))
          : Array.from({ length: 2 }).map((_, index) => (
              <Row key={`provider-row-${index}`}>
                <Cell width={Width.SMALL}>Geen partij gevonden</Cell>
                <Cell width={Width.BIG}>Geen gebruik gevonden</Cell>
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
        <RichText data={page.introduction} />
      </Element>

      <Element title="Verantwoordelijkheid">
        <RichText data={page.responsibility} />
      </Element>

      <Element title="Contactgegevens">
        {page.contact.map((contact, index) => (
          <div key={`contact-${index}`}>
            <Title>{contact.name}</Title>
            <Text>{contact.address}</Text>
            <Text>
              <Link href={`mailto:${contact.email}`}>{contact.email}</Link>
            </Text>
          </div>
        ))}
      </Element>

      <Element title="Doeleinden en rechtsgronden">
        <Title>Chiro Stam</Title>
        <RichText data={page.legalBasis.introduction} />
        <PurposesTable purposes={page.legalBasis.basis} />

        <Title>Welke gegevens verwerken we?</Title>
        <RichText data={page.legalBasis.whatData} />

        <Title>Toestemming</Title>
        <RichText data={page.legalBasis.consent} />

        <Title>Chirojeugd Vlaanderen</Title>
        <RichText data={page.legalBasis.federationIntroduction} />
        <PurposesTable purposes={page.legalBasis.federationBasis} />
      </Element>

      <Element title="Verstrekking aan derden">
        <RichText data={page.thirdParties.introduction} />

        <ProvidersTable providers={page.thirdParties.providers ?? []} />

        <Title>Overheid</Title>
        <RichText data={page.thirdParties.authorities} />

        <Title>Waarborgen</Title>
        <RichText data={page.thirdParties.safeguards} />
      </Element>

      <Element title="Bewaartermijn">
        <RichText data={page.retention} />
      </Element>

      <Element title="Beveiliging van de gegevens">
        <RichText data={page.security.introduction} />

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
        <RichText data={page.rights} />
      </Element>

      <Element title="Klachten">
        <RichText data={page.complaints.introduction} />
        <Text>
          Toezichthoudende autoriteit:{' '}
          <Link href={page.complaints.authorityUrl} target='_blank'>{page.complaints.authorityName}</Link>
        </Text>
      </Element>

      <Element title="Wijziging privacyverklaring">
        <RichText data={page.changes} />
      </Element>
    </>
  )
}
