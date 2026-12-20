import Heading from '@/components/heading'
import Image from '@/components/image'
import { Height } from '@/components/layout/dimensions'
import Column from '@/components/layout/flex/column'
import { Gap } from '@/components/layout/gap'
import Link from '@/components/link'
import { Item, List } from '@/components/list'
import { RichText } from '@/components/rich-text'
import Subheading from '@/components/sub-heading'
import Subtitle from '@/components/sub-title'
import Title from '@/components/title'
import { hasRichTextContent } from '@/fields/editor'
import { formatDates } from '@/lib/format'
import { slugify } from '@/lib/slugify'
import { getImage } from '@/repositories/images'
import { getProgram } from '@/repositories/program'
import { getSiteSettings } from '@/repositories/site-settings'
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
        <Subheading>{program.title ?? "Titel"}</Subheading>
      </Column>

      <Image src={image.url} alt={image.alt} height={Height.LARGE} />

      <Column gap={Gap.SMALL}>
        {(importantDescription || importantDates) && (
          <Column>
            <Title>Belangrijk</Title>
            <Subtitle>Belangrijke informatie, datums en activiteiten</Subtitle>

            {importantDescription && <RichText data={importantDescription} />}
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
                  {importantDate.title ?? "Titel"}: {date ?? "Datum"}
                  <br />
                  <p className="italic">{importantDate.description ?? "Beschrijving"}</p>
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
              <Title>{group.group.title ?? "Titel"}</Title>
              <Subtitle>
                Programma en planning voor de {group.group.title ?? "Afdeling"}
              </Subtitle>

              {group.description && <RichText data={group.description} />}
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
                      <Item key={`${slugify(group.group.title ?? "Titel")}-activity-${index}`}>
                        {activity.title ?? "Titel"}: {date ?? "Datum"}
                        <br />
                        <p className="italic">{activity.description ?? "Beschrijving"}</p>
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
