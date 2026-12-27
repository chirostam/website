import Hero from '@/app/(frontend)/(home)/hero'
import Quote from '@/app/(frontend)/(home)/quote'
import Element from '@/components/element/element'
import Heading from '@/components/heading'
import { Align } from '@/components/layout/flex/align'
import Column from '@/components/layout/flex/column'
import { Gap } from '@/components/layout/gap'
import Grid from '@/components/layout/grid/grid'
import { Size } from '@/components/layout/grid/size'
import Link from '@/components/link'
import Text from '@/components/text'
import { linkToHref } from '@/fields/link'
import { formatDate, formatDates } from '@/lib/format'
import { Page } from '@/lib/pages'
import { HomePage as HomePageType } from '@/payload-types'
import { getImage } from '@/repositories/images'
import { getPage } from '@/repositories/pages'
import { getLatestPosts } from '@/repositories/posts'
import { RichText } from '@/components/rich-text'
import Card from '@/components/card'
import Subtitle from '@/components/sub-title'

export default async function HomePage() {
  const page = (await getPage(Page.HOME)) as HomePageType
  const image = await getImage(page.hero.image)
  const posts = await getLatestPosts(page.postsCount ?? 3)

  return (
    <>
      <Hero
        title={page.hero.title ?? 'Titel'}
        subtitle={page.hero.description ?? 'Beschrijving'}
        image={{ src: image.url, alt: image.alt }}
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

        <ul className="border-s-2 border-slate-200 flex flex-col gap-8">
          {page.activities &&
            page.activities.length > 0 &&
            page.activities.map(({ id, info, link }) => (
              <li className="ml-4" key={`activity-${id}`}>
                <Column gap={Gap.NONE}>
                  <p className="text-sm font-bold text-slate-500">
                    {formatDates(
                      info.endDate
                        ? [new Date(info.startDate), new Date(info.endDate)]
                        : [new Date(info.startDate)],
                    ) ?? 'Datum'}
                  </p>
                  <h3 className="text-xl font-bold text-slate-700">{info.title}</h3>
                  <Text>
                    {info.description ?? 'Beschrijving'}
                    {link && link[0] && (
                      <>
                        <br />
                        <Link
                          href={linkToHref(link[0]) ?? '#'}
                          target={['internal', 'post'].includes(link[0].type) ? '_self' : '_blank'}
                        >
                          {link[0].title ?? 'Link'}
                        </Link>
                      </>
                    )}
                  </Text>
                </Column>
              </li>
            ))}
        </ul>
      </Column>

      <Quote />
    </>
  )
}
