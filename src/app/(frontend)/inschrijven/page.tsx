import Element from '@/components/element/element'
import { Gap } from '@/components/layout/gap'
import Grid from '@/components/layout/grid/grid'
import { Size } from '@/components/layout/grid/size'
import { Page } from '@/lib/pages'
import { RegisterPage as RegisterPageType } from '@/payload-types'
import { getPage } from '@/repositories/pages'
import { RichText } from '@/components/rich-text'
import { Metadata } from 'next'
import Card from '@/components/card'
import { linkToHref } from '@/fields/link'
import { getImage } from '@/repositories/images'
import Text from '@/components/text'
import { Header } from '@/components/table/header'
import { Cell } from '@/components/table/cell'
import { Row } from '@/components/table/row'
import { Width } from '@/components/table/width'
import Link from '@/components/link'

export const metadata: Metadata = { title: 'Inschrijven' }

export default async function RegisterPage() {
  const page = (await getPage(Page.REGISTER)) as RegisterPageType;
  const memberCosts = [...page.register.memberCost].sort(
    (a, b) => Number(a.amount) - Number(b.amount),
  )
  const optionsInOurShop = [...page.uniform.optionsInOurShop].sort(
    (a, b) => Number(a.amount) - Number(b.amount),
  )

  return (
    <>
      <Element title="Inschrijven">
        <RichText data={page.register.info} />

        {page.register.links && page.register.links.length > 0 && (
          <Grid size={Size.LARGE} gap={Gap.LARGE}>
            {page.register.links.map(async (link, index) => {
              const image = await getImage(link.image)
              const href = linkToHref(link)

              return (
                <Card
                  key={`link-card-${index}`}
                  title={link.title}
                  description={href}
                  href={href}
                  image={{ src: image.url, alt: image.alt }}
                />
              )
            })}
          </Grid>
        )}

        <Text>In deze tabel kan u zien waar het lidgeld naartoe gaat.</Text>

        <table>
          <thead>
            <tr>
              <Header width={Width.HALF_HALF}>Doel</Header>
              <Header width={Width.HALF_HALF}>Euro</Header>
            </tr>
          </thead>
          <tbody>
            {memberCosts.length > 0
              ? memberCosts.map((memberCost, index) => (
                  <Row key={`member-cost-row-${index}`}>
                    <Cell width={Width.HALF_HALF}>{memberCost.purpose}</Cell>
                    <Cell width={Width.HALF_HALF}>€{memberCost.amount}</Cell>
                  </Row>
                ))
              : Array.from({ length: 2 }).map((_, index) => (
                  <Row key={`member-cost-row-${index}`}>
                    <Cell width={Width.HALF_HALF}>Geen doel gevonden</Cell>
                    <Cell width={Width.HALF_HALF}>€0</Cell>
                  </Row>
                ))}
          </tbody>
        </table>
      </Element>

      <Element title='Financiële informatie'>
        <RichText data={page.financial.info} />

        {page.financial.links && page.financial.links.length > 0 && (
          <Grid size={Size.LARGE} gap={Gap.LARGE}>
            {page.financial.links.map(async (link, index) => {
              const image = await getImage(link.image)
              const href = linkToHref(link)

              return (
                <Card
                  key={`link-card-${index}`}
                  title={link.title}
                  description={href}
                  href={href}
                  image={{ src: image.url, alt: image.alt }}
                />
              )
            })}
          </Grid>
        )}
      </Element>

      <Element title="Uniform">
        <RichText data={page.uniform.info} />

        <table>
          <thead>
            <tr>
              <Header width={Width.HALF_HALF}>Uniformstuk</Header>
              <Header width={Width.HALF_HALF}>Euro</Header>
            </tr>
          </thead>
          <tbody>
            {optionsInOurShop.length > 0
              ? optionsInOurShop.map((optionInOurShop, index) => (
                  <Row key={`uniform-row-${index}`}>
                    <Cell width={Width.HALF_HALF}>
                      {optionInOurShop.name}
                      {optionInOurShop.secondHand && ' (tweedehands)'}
                    </Cell>
                    <Cell width={Width.HALF_HALF}>€{optionInOurShop.amount}</Cell>
                  </Row>
                ))
              : Array.from({ length: 2 }).map((_, index) => (
                  <Row key={`uniform-row-${index}`}>
                    <Cell width={Width.HALF_HALF}>Geen uniform gevonden</Cell>
                    <Cell width={Width.HALF_HALF}>€0</Cell>
                  </Row>
                ))}
          </tbody>
        </table>

        <Text>Nieuwe speelkledij, truien en andere Chirospullen kan je vinden in <Link href='https://www.debanier.be/' target='_blank'>De Banier</Link>.</Text>
      </Element>
    </>
  )
}
