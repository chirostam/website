import MinimalElement, { Side } from '@/components/element/minimal-element'
import Heading from '@/components/heading'
import Column from '@/components/layout/flex/column'
import { Gap } from '@/components/layout/gap'
import Link from '@/components/link'
import { Item, List } from '@/components/list'
import Subtitle from '@/components/sub-title'
import Text from '@/components/text'
import { formatAge } from '@/lib/format'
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
      <Link href="/ons-team">← Ons Team</Link>

      <Column gap={Gap.NONE}>
        <Heading>{group.title}</Heading>
        <Subtitle>
          {group.minAge ?? '?'} tot {group.maxAge ?? '?'} jaar
        </Subtitle>
      </Column>

      {!group.supervisors ||
        (group.supervisors.length <= 0 && <Text>Geen leiding gevonden...</Text>)}

      {group.supervisors && group.supervisors.length > 0 && (
        <Column gap={Gap.EXTRA_LARGE}>
          {group.supervisors.map(async (supervisor, index) => {
            const image = await getImage(supervisor.image)
            const yearsSupervisor =
              supervisor.history && supervisor.history.length > 0
                ? supervisor.history.length + 1
                : 0
            const yearsHeadSupervisor = supervisor.headSupervisorSince
              ? formatAge(new Date(supervisor.headSupervisorSince)) + 1
              : 0

            return (
              <MinimalElement
                key={`supervisor-${index}`}
                title={supervisor.name ?? 'Naam'}
                image={{
                  src: image.url,
                  alt: image.alt,
                  width: image.width,
                  height: image.height,
                  side: index % 2 ? Side.LEFT : Side.RIGHT,
                }}
              >
                <h3 className="text-sm font-bold text-slate-500">
                  <span>
                    {supervisor.history && supervisor.history.length > 0
                      ? `${yearsSupervisor}de`
                      : '1ste'}{' '}
                    jaar leiding
                  </span>
                  <br />
                  {supervisor.isHeadSupervisor && (
                    <span>
                      {yearsHeadSupervisor}
                      {yearsHeadSupervisor === 1 ? 'ste' : 'de'} jaar groepsleiding
                    </span>
                  )}
                </h3>
                <List>
                  <Item>
                    <strong className="font-bold">Leeftijd:</strong>{' '}
                    {supervisor.birthDate
                      ? `${formatAge(new Date(supervisor.birthDate))} jaar`
                      : 'Leeftijd'}
                  </Item>
                  {supervisor.isHeadSupervisor && (
                    <Item>
                      <strong className="font-bold">Telefoonnummer:</strong>{' '}
                      <Link href={`tel:${supervisor.phone}`}>
                        {supervisor.phone ?? 'Telefoonnummer'}
                      </Link>
                    </Item>
                  )}
                  <Item>
                    <strong className="font-bold">Studie:</strong> {supervisor.study ?? 'Studie'}
                  </Item>
                  <Item>
                    <strong className="font-bold">Favoriete Chirospel:</strong>{' '}
                    {supervisor.favouriteChiroGame ?? 'Spel'}
                  </Item>
                  {supervisor.history && supervisor.history.length > 0 && (
                    <Item>
                      <strong className="font-bold">Vorige jaren als leiding</strong>
                      <List>
                        {supervisor.history.map((history, index) => {
                          if (typeof history.group === 'string') return null

                          return (
                            <Item key={`${slugify(supervisor.name ?? 'Naam')}-history-${index}`}>
                              <strong className="font-bold">{history.year ?? 'Jaar'}:</strong>{' '}
                              {history.group.title ?? 'Titel'}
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
