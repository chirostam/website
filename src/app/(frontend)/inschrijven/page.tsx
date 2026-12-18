import Element from '@/components/element/element'
import { Gap } from '@/components/layout/gap'
import Grid from '@/components/layout/grid/grid'
import { Size } from '@/components/layout/grid/size'
import { RichTextConverters } from '@/components/rich-text'
import { Page } from '@/lib/pages'
import { RegisterPage as RegisterPageType } from '@/payload-types'
import { getPage } from '@/repositories/pages'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { Metadata } from 'next'
import Card from '@/components/card'
import { linkToHref } from '@/fields/link'
import { getImage } from '@/repositories/images'
import Text from '@/components/text'
import { Header } from '@/components/table/header'
import { Cell } from '@/components/table/cell'
import { Row } from '@/components/table/row'
import { Width } from '@/components/table/width'
import { displayUrl } from '@/lib/format'

export const metadata: Metadata = { title: 'Inschrijven' }

export default async function RegisterPage() {
  const page = (await getPage(Page.REGISTER)) as RegisterPageType

  return (
    <>
      <Element title="Inschrijven">
        <RichText data={page.register.info} converters={RichTextConverters} />

        {page.register.links && page.register.links.length > 0 && (
          <Grid size={Size.LARGE} gap={Gap.LARGE}>
            {page.register.links.map(async (link, index) => {
              const image = await getImage(link.image)
              if (!image.url) return null

              const href = linkToHref(link);

              return (
                <Card
                  key={`link-card-${index}`}
                  title={link.title}
                  description={displayUrl(href)}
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
            {page.register.memberCost.map((memberCost, index) => (
              <Row key={`table-row-${index}`}>
                <Cell width={Width.HALF_HALF}>{memberCost.purpose}</Cell>
                <Cell width={Width.HALF_HALF}>€{memberCost.amount}</Cell>
              </Row>
            ))}
          </tbody>
        </table>
      </Element>

      <Element title="Uniform">
        <RichText data={page.uniform.info} converters={RichTextConverters} />

        <table>
          <thead>
            <tr>
              <Header width={Width.HALF_HALF}>Uniformstuk</Header>
              <Header width={Width.HALF_HALF}>Euro</Header>
            </tr>
          </thead>
          <tbody>
            {page.uniform.optionsInOurShop.map((option, index) => (
              <Row key={`table-row-${index}`}>
                <Cell width={Width.HALF_HALF}>
                  {option.name}{' '}
                  {option.secondHand ? <span className="italic">(tweedehands)</span> : ''}
                </Cell>
                <Cell width={Width.HALF_HALF}>€{option.amount}</Cell>
              </Row>
            ))}
          </tbody>
        </table>
      </Element>
    </>
  )
}
