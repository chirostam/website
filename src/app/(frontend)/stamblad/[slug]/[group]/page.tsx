import Heading from '@/components/heading'
import Image from '@/components/image'
import { Width } from '@/components/layout/dimensions'
import Column from '@/components/layout/flex/column'
import { Gap } from '@/components/layout/gap'
import Link from '@/components/link'
import { RichText } from '@/components/rich-text'
import Subtitle from '@/components/sub-title'
import Text from '@/components/text'
import { formatDate, formatDates } from '@/lib/format'
import { getImage } from '@/repositories/images'
import { getProgramForGroup } from '@/repositories/program'
import { Metadata, ResolvingMetadata } from 'next'
import { notFound } from 'next/navigation'
import { cache } from 'react'

const getProgramCached = cache(getProgramForGroup)

interface Props {
  params: Promise<{ slug: string; group: string }>
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug, group } = await params
  const program = await getProgramCached(slug, group)
  const { title: parentTitle } = await parent
  const siteTitle = parentTitle?.absolute

  if (!program || typeof program.group.group === 'string')
    return { title: `${siteTitle} - Stamblad niet gevonden` }
  const title = `${siteTitle} - Stamblad - ${program.title} -${program.group.group.title}`
  return { title }
}

export default async function ProgramForGroupPage({ params }: Props) {
  const { slug, group } = await params
  const program = await getProgramCached(slug, group)
  if (!program || typeof program.group.group === 'string') notFound()

  const activities = [...(program.group.activities ?? [])].sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
  )

  return (
    <Column gap={Gap.SMALL}>
      <Link href={`/stamblad/${program.slug}`}>← Stamblad {program.title}</Link>

      <Column gap={Gap.NONE}>
        <Heading>Stamblad voor de {program.group.group.title}</Heading>
        <Subtitle>{program.title ?? 'Titel'}</Subtitle>
      </Column>

      {program.group.description && <RichText data={program.group.description} />}

      {program.group.activities && program.group.activities.length > 0 && (
        <ul className="border-s-2 border-slate-200 flex flex-col gap-8">
          {activities.map(async (activity) => {
            const image = activity.image ? await getImage(activity.image) : null

            return (
              <li className="ml-4" key={`activity-${activity.id}`}>
                <Column gap={Gap.SMALL}>
                  <Column gap={Gap.NONE}>
                    <p className="text-sm font-bold text-slate-500">
                      {formatDates(
                        activity.endDate
                          ? [new Date(activity.startDate), new Date(activity.endDate)]
                          : [new Date(activity.startDate)],
                        (d) => formatDate(d, true),
                      ) ?? 'Datum'}
                    </p>

                    <h3 className="text-xl font-bold text-slate-700">{activity.title}</h3>
                    {activity.description && <Text>{activity.description}</Text>}
                  </Column>

                  {image && <Image src={image.url} alt={image.alt} width={Width.EXTRA_LARGE} />}
                </Column>
              </li>
            )
          })}
        </ul>
      )}
    </Column>
  )
}
