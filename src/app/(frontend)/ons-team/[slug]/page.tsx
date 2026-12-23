import MinimalElement, { Side } from '@/components/element/minimal-element'
import Heading from '@/components/heading'
import Column from '@/components/layout/flex/column'
import { Gap } from '@/components/layout/gap'
import Link from '@/components/link'
import { Item, List } from '@/components/list'
import Subheading from '@/components/sub-heading'
import Text from '@/components/text'
import { slugify } from '@/lib/slugify'
import { getGroup } from '@/repositories/groups'
import { getImage } from '@/repositories/images'
import { Metadata, ResolvingMetadata } from 'next'
import { notFound } from 'next/navigation'
import { cache } from 'react'

const getGroupCached = cache(getGroup)

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params
  const group = await getGroupCached(slug)
  const { title: parentTitle } = await parent
  const siteTitle = parentTitle?.absolute

  if (!group) return { title: `${siteTitle} - Afdeling niet gevonden` }
  const title = `${siteTitle} - Ons Team - ${group.title}`
  return { title }
}

export default async function GroupPage({ params }: Props) {
  const { slug } = await params
  const group = await getGroupCached(slug)
  if (!group) notFound()

  return (
    <Column gap={Gap.SMALL}>
      <Link href="/ons-team">
        ← Ons Team
      </Link>

      <Column gap={Gap.NONE}>
        <Heading>{group.title}</Heading>
        <Subheading>
          {group.minAge ?? "?"} tot {group.maxAge ?? "?"} jaar
        </Subheading>
      </Column>

      {!group.supervisors || (group.supervisors.length <= 0 && <Text>Geen leiding gevonden...</Text>)}

      {group.supervisors && group.supervisors.length > 0 && (
        <Column gap={Gap.EXTRA_LARGE}>
          {group.supervisors.map(async (supervisor, index) => {
            const image = await getImage(supervisor.image)

            return (
              <MinimalElement
                key={`supervisor-${index}`}
                title={supervisor.name ?? "Naam"}
                image={{ src: image.url, alt: image.alt, side: index % 2 ? Side.LEFT : Side.RIGHT }}
              >
                <h3 className="text-sm font-bold text-slate-500">
                  {supervisor.history && supervisor.history.length > 0 ? `${supervisor.history.length + 1}de` : "1ste"} jaar leiding
                </h3>
                <List>
                  <Item>Studie: {supervisor.study ?? "Studie"}</Item>
                  <Item>Favoriete Chirospel: {supervisor.favouriteChiroGame ?? "Spel"}</Item>
                  {supervisor.history && supervisor.history.length > 0 && (
                    <Item>
                      Vorige jaren leiding
                      <List>
                        {supervisor.history.map((history, index) => {
                          if (typeof history.group === 'string') return null

                          return (
                            <Item key={`${slugify(supervisor.name ?? "Naam")}-history-${index}`}>
                              {history.year ?? "Jaar"}: {history.group.title ?? "Titel"}
                            </Item>
                          )
                        })}
                      </List>
                    </Item>
                  )}
                </List>
              </MinimalElement>
            )
          })}
        </Column>
      )}
    </Column>
  )
}
