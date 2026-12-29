import Heading from '@/components/heading'
import { Image } from '@/components/image/image'
import Column from '@/components/layout/flex/column'
import { Gap } from '@/components/layout/gap'
import Link from '@/components/link'
import { RichText } from '@/components/rich-text'
import Subtitle from '@/components/sub-title'
import Timeline from '@/components/timeline'
import { getImage } from '@/repositories/images'
import { getProgramForGroup } from '@/repositories/program'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { cache } from 'react'

const getProgramCached = cache(getProgramForGroup)

interface Props {
  params: Promise<{ slug: string; group: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, group } = await params
  const program = await getProgramCached(slug, group)

  if (!program || typeof program.group.group === 'string')
    return { title: `Stamblad - Stamblad niet gevonden` }

  return { title: `Stamblad - ${program.title} - ${program.group.group.title}` }
}

export default async function ProgramForGroupPage({ params }: Props) {
  const { slug, group } = await params
  const program = await getProgramCached(slug, group)
  if (!program || typeof program.group.group === 'string') notFound()

  const isImage = program.group.programType === 'image'

  const image = isImage && program.group.image ? await getImage(program.group.image) : null

  const activities = isImage
    ? []
    : [...(program.group.activities ?? [])].sort(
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

      {isImage && image ? (
        <Image src={image.url} alt={image.alt} width={image.width!} height={image.height!} />
      ) : (
        activities.length > 0 && (
          <Timeline
            items={await Promise.all(
              activities.map(async (activity) => ({
                id: activity.id!,
                title: activity.title,
                startDate: activity.startDate,
                endDate: activity.endDate,
                description: activity.description,
                image: activity.image ? await getImage(activity.image) : null,
              })),
            )}
          />
        )
      )}
    </Column>
  )
}
