import Heading from '@/components/heading'
import Column from '@/components/layout/flex/column'
import { Gap } from '@/components/layout/gap'
import { RichText } from '@/components/rich-text'
import Subtitle from '@/components/sub-title'
import Text from '@/components/text'
import { formatDate, formatDates } from '@/lib/format'
import { getProgramForGroup } from '@/repositories/program'
import { Metadata, ResolvingMetadata } from 'next'
import NextLink from 'next/link'
import { notFound } from 'next/navigation'
import { cache } from 'react'
import ProgramPage from '@/app/(frontend)/stamblad/[slug]/page'
import Row from '@/components/layout/flex/row'
import { Justify } from '@/components/layout/flex/justify'
import { Align } from '@/components/layout/flex/align'
import Link from '@/components/link'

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
  const title = `${siteTitle} - Stamblad - ${program.title} - ${program.group.group.title}`
  return { title }
}

export default async function ProgramForGroupPage({ params }: Props) {
  const { slug, group } = await params
  const program = await getProgramCached(slug, group)
  if (!program || typeof program.group.group === 'string') notFound()

  const activities = [...(program.group.activities ?? [])].sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
  )
  const closeHref = `/stamblad/${program.slug}`

  return (
    <>
      <div inert>
        <ProgramPage params={params} />
      </div>

      <NextLink
        href={closeHref}
        scroll={false}
        tabIndex={-1}
        aria-hidden
        className="fixed inset-0 z-60 bg-black/50"
      />

      <dialog
        open
        data-scroll-lock
        aria-label={`Stamblad voor de ${program.group.group.title}`}
        className="fixed inset-0 z-60 m-auto flex h-fit min-h-[50dvh] max-h-[85dvh] w-[min(40rem,calc(100%-2rem))] flex-col overflow-hidden rounded-lg bg-white p-0"
      >
        <div className={`shrink-0 border-b border-slate-200 px-6 pt-6 pb-3 flex flex-row ${Justify.BETWEEN} ${Align.CENTER} flex-wrap ${Gap.SMALL}`}>
          <Column gap={Gap.NONE}>
            <Heading>Stamblad voor de {program.group.group.title}</Heading>
            <Subtitle>{program.title ?? 'Titel'}</Subtitle>
          </Column>

          <Link href={closeHref}>Stamblad Sluiten ✕</Link>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pt-4 pb-6">
          <Column gap={Gap.MEDIUM}>
            {program.group.description && <RichText data={program.group.description} />}

            {activities.length > 0 && (
              <ul className="border-s-2 border-slate-200 flex flex-col gap-8">
                {activities.map((activity) => (
                  <li className="ml-4" key={`activity-${activity.id}`}>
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
                  </li>
                ))}
              </ul>
            )}
          </Column>
        </div>
      </dialog>
    </>
  )
}
