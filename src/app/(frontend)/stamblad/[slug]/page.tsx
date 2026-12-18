import Heading from '@/components/heading'
import Image from '@/components/image'
import { Height } from '@/components/layout/dimensions'
import Column from '@/components/layout/flex/column'
import { Gap } from '@/components/layout/gap'
import Link from '@/components/link'
import { Item, List } from '@/components/list'
import { RichTextConverters } from '@/components/rich-text'
import Subheading from '@/components/subheading'
import { hasRichTextContent } from '@/fields/editor'
import { formatDates } from '@/lib/format'
import { slugify } from '@/lib/slugify'
import { getImage } from '@/repositories/images'
import { getProgram } from '@/repositories/program'
import { getSiteSettings } from '@/repositories/site-settings'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { Metadata, ResolvingMetadata } from 'next'
import { notFound } from 'next/navigation'
import { cache } from 'react'

const getProgramCached = cache(getProgram)

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params
  const program = await getProgramCached(slug)
  const { title: parentTitle } = await parent
  const siteTitle = parentTitle?.absolute

  if (!program) return { title: `${siteTitle} - Stamblad niet gevonden` }
  const title = `${siteTitle} - Stamblad - ${program.title}`
  return { title }
}

export default async function ProgramPage({ params }: Props) {
  const { slug } = await params
  const program = await getProgramCached(slug)
  if (!program) notFound()

  const settings = await getSiteSettings()
  const image = await getImage(settings.programImage)
  if (!image.url) throw new Error('Image URL not found')

  const important = program.important
  const importantDescription = hasRichTextContent(important?.description)
    ? important?.description
    : null
  const importantDates = important?.dates?.length ? important.dates : null

  return (
    <Column gap={Gap.SMALL}>
      <Link href="/stamblad" target="_self">
        ← Stamblad
      </Link>

      <Column gap={Gap.NONE}>
        <Heading>Stamblad</Heading>
        <Subheading>{program.title}</Subheading>
      </Column>

      <Image src={image.url} alt={image.alt} height={Height.LARGE} />

      <Column gap={Gap.SMALL}>
        {(importantDescription || importantDates) && (
          <Column>
            <h3 className="text-lg font-bold text-slate-700">Belangrijk</h3>
            <h3 className="text-sm font-bold text-slate-500">
              Belangrijke informatie, datums en activiteiten
            </h3>

            {importantDescription && (
              <RichText data={importantDescription} converters={RichTextConverters} />
            )}
          </Column>
        )}

        {importantDates && (
          <List>
            {importantDates.map((importantDate, index) => {
              const date = formatDates(
                importantDate.endDate
                  ? [new Date(importantDate.startDate), new Date(importantDate.endDate)]
                  : [new Date(importantDate.startDate)],
              )
              return (
                <Item key={`important-date-${index}`}>
                  {importantDate.title}: {date}
                  <br />
                  <p className="italic">{importantDate.description}</p>
                </Item>
              )
            })}
          </List>
        )}
      </Column>
      {program.groups.length > 0 &&
        program.groups.map((group, index) => {
          if (typeof group.group === 'string') return null

          return (
            <Column key={`program-group-${index}`}>
              <h3 className="text-lg font-bold text-slate-700">{group.group.title}</h3>
              <h3 className="text-sm font-bold text-slate-500">
                Programma en planning voor de {group.group.title}
              </h3>

              {group.description && (
                <RichText data={group.description} converters={RichTextConverters} />
              )}
              {group.activities.length > 0 && (
                <List>
                  {group.activities.map((activity, index) => {
                    if (typeof group.group === 'string') return null

                    const date = formatDates(
                      activity.endDate
                        ? [new Date(activity.startDate), new Date(activity.endDate)]
                        : [new Date(activity.startDate)],
                    )

                    return (
                      <Item key={`${slugify(group.group.title)}-activity-${index}`}>
                        {activity.title}: {date}
                        <br />
                        <p className="italic">{activity.description}</p>
                      </Item>
                    )
                  })}
                </List>
              )}
            </Column>
          )
        })}
    </Column>
  )
}
