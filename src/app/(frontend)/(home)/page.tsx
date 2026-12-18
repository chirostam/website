import { Page } from '@/lib/pages'
import { getImage } from '@/repositories/images'
import { getPage } from '@/repositories/pages'
import Hero from '@/app/(frontend)/(home)/hero'
import Column from '@/components/layout/flex/column'
import Subheading from '@/components/subheading'
import Heading from '@/components/heading'
import { Gap } from '@/components/layout/gap'
import Activities from '@/app/(frontend)/(home)/activities'
import Quote from '@/app/(frontend)/(home)/quote'
import { HomePage as HomePageType } from '@/payload-types'
import Text from '@/components/text'
import Link from '@/components/link'
import Posts from '@/app/(frontend)/(home)/(posts)/posts'
import { linkToHref } from '@/fields/link'
import { Align } from '@/components/layout/flex/align'
import Element from '@/components/element/element'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { RichTextConverters } from '@/components/rich-text'

export default async function HomePage() {
  const page = (await getPage(Page.HOME)) as HomePageType
  const image = await getImage(page.hero.image)
  if (!image.url) throw new Error('Image URL not found')

  return (
    <>
      <Hero
        title={page.hero.title}
        subtitle={page.hero.description}
        image={{ src: image.url, alt: image.alt }}
        links={
          page.hero.links?.map((link) => {
            return {
              title: link.title,
              href: linkToHref(link),
            }
          }) ?? []
        }
      />

      <Column gap={Gap.SMALL}>
        <Column>
          <Subheading>Berichten</Subheading>
          <Heading>Laatste nieuwtjes</Heading>

          <Column gap={Gap.LARGE}>
            <Posts postsCount={page.postsCount} />
            <Column align={Align.CENTER}>
              <Link href="/berichten" target="_self">
                Lees hier alle berichten
              </Link>
            </Column>
          </Column>
        </Column>
      </Column>

      <Element title="Wat is Chiro Stam?">
        <RichText data={page.whatAreWe} converters={RichTextConverters} />
      </Element>

      <Column gap={Gap.SMALL}>
        <Column>
          <Subheading>Activiteiten</Subheading>
          <Heading>Tijdens dit Chirojaar</Heading>
          <Text>
            Dit zijn alleen publieke activiteiten, activiteiten voor leden staan op{' '}
            <Link href="https://inschrijven.chirostam.com" target='_blank'>het Ledenportaal</Link>.
          </Text>
        </Column>

        <Activities activities={page.activities} />
      </Column>

      <Quote />
    </>
  )
}
