import Hero from '@/app/(frontend)/(home)/hero'
import Quote from '@/app/(frontend)/(home)/quote'
import Card from '@/components/card'
import Element from '@/components/element/element'
import Heading from '@/components/heading'
import { Align } from '@/components/layout/flex/align'
import Column from '@/components/layout/flex/column'
import { Gap } from '@/components/layout/gap'
import Grid from '@/components/layout/grid/grid'
import { Size } from '@/components/layout/grid/size'
import Link from '@/components/link'
import { RichText } from '@/components/rich-text'
import Subtitle from '@/components/sub-title'
import Text from '@/components/text'
import Timeline from '@/components/timeline'
import { linkToHref } from '@/fields/link'
import { formatDate } from '@/lib/format'
import { Page } from '@/lib/pages'
import { HomePage as HomePageType } from '@/payload-types'
import { getImage } from '@/repositories/images'
import { getPage } from '@/repositories/pages'
import { getLatestPosts } from '@/repositories/posts'

export default async function HomePage() {
  const page = (await getPage(Page.HOME)) as HomePageType
  const image = await getImage(page.hero.image)
  const posts = await getLatestPosts(page.postsCount ?? 3)

  return (
    <>
      <Hero
        title={page.hero.title ?? 'Titel'}
        subtitle={page.hero.description ?? 'Beschrijving'}
        image={{ src: image.url, alt: image.alt, width: image.width, height: image.height }}
        links={
          page.hero.links?.map((link) => {
            return {
              title: link.title ?? 'Link',
              href: linkToHref(link) ?? '#',
            }
          }) ?? []
        }
      />

      <Column gap={Gap.SMALL}>
        <Column>
          <Subtitle>Berichten</Subtitle>
          <Heading>Laatste nieuwtjes</Heading>

          <Column gap={Gap.LARGE}>
            {posts.length <= 0 ? (
              <Text>Geen berichten gevonden...</Text>
            ) : (
              <Grid size={Size.LARGE} gap={Gap.LARGE}>
                {posts.map(async (post, index) => {
                  const image = await getImage(post.image)

                  return (
                    <Card
                      key={`post-${index}`}
                      title={post.title ?? 'Titel'}
                      description={
                        post.date
                          ? `${formatDate(new Date(post.date))} (Chirojaar ${post.academicYear})`
                          : 'Datum'
                      }
                      href={`/berichten/${post.academicYear}/${post.slug}`}
                      image={{ src: image.url, alt: image.alt }}
                    />
                  )
                })}
              </Grid>
            )}

            {posts.length > 0 && (
              <Column align={Align.CENTER}>
                <Link href="/berichten">Lees hier alle berichten</Link>
              </Column>
            )}
          </Column>
        </Column>
      </Column>

      <Element title="Wat is Chiro Stam?">
        <RichText data={page.whatAreWe} />
      </Element>

      <Column gap={Gap.SMALL}>
        <Column>
          <Subtitle>Activiteiten</Subtitle>
          <Heading>Tijdens dit Chirojaar</Heading>

          <Text>
            {page.activities && page.activities.length > 0
              ? 'Dit zijn alle publieke activiteiten.'
              : 'Er zijn geen publieke activiteiten gevonden voor dit Chirojaar...'}
            <br /> Activiteiten voor leden staan op{' '}
            <Link href="https://inschrijven.chirostam.com" target="_blank">
              het Ledenportaal
            </Link>
            .
          </Text>
        </Column>

        {page.activities && page.activities.length > 0 && (
          <Timeline
            showTime={false}
            items={(page.activities ?? []).map(({ id, info, link }) => ({
              id: id!,
              title: info.title,
              startDate: info.startDate,
              endDate: info.endDate,
              description: info.description ?? 'Beschrijving',
              link: link?.[0]
                ? {
                    title: link[0].title ?? 'Link',
                    href: linkToHref(link[0]) ?? '#',
                    target: ['internal', 'post'].includes(link[0].type) ? '_self' : '_blank',
                  }
                : null,
            }))}
          />
        )}
      </Column>

      <Quote />
    </>
  )
}
