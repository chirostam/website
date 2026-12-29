import Card from '@/components/card'
import Heading from '@/components/heading'
import Image from '@/components/image'
import { Height } from '@/components/layout/dimensions'
import Column from '@/components/layout/flex/column'
import { Gap } from '@/components/layout/gap'
import Grid from '@/components/layout/grid/grid'
import { Size } from '@/components/layout/grid/size'
import Link from '@/components/link'
import { Item, List } from '@/components/list'
import { RichText } from '@/components/rich-text'
import Subtitle from '@/components/sub-title'
import Text from '@/components/text'
import Title from '@/components/title'
import { formatDate, formatDates } from '@/lib/format'
import { getImage } from '@/repositories/images'
import { getAvailableProgram } from '@/repositories/program'
import { getSiteSettings } from '@/repositories/site-settings'
import { Metadata, ResolvingMetadata } from 'next'
import { notFound } from 'next/navigation'
import { cache } from 'react'

const getProgramCached = cache(getAvailableProgram)

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params
  const program = (await getProgramCached(slug))?.program
  const { title: parentTitle } = await parent
  const siteTitle = parentTitle?.absolute

  if (!program) return { title: `${siteTitle} - Stamblad niet gevonden` }
  const title = `${siteTitle} - Stamblad - ${program.title}`
  return { title }
}

export default async function ProgramPage({ params }: Props) {
  const { slug } = await params
  const available = await getProgramCached(slug)
  if (!available) notFound()
  const { program, isLatest, latest, previous } = available

  const settings = await getSiteSettings()
  const image = await getImage(settings.programImage)
  const hasImportantDates = program.important?.dates && program.important?.dates.length > 0
  const importantDates = [...(program.important?.dates ?? [])].sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
  )
  const groups = program.groups
    .map(({ group }) => group)
    .filter((group) => typeof group !== 'string')
    .sort((a, b) => a.minAge - b.minAge)

  return (
    <Column gap={Gap.SMALL}>
      <Column gap={Gap.NONE}>
        <Heading>{isLatest ? 'Nieuwste' : 'Vorige'} Stamblad</Heading>
        <Subtitle>{program.title ?? 'Titel'}</Subtitle>
      </Column>

      {isLatest && (
        <Column gap={Gap.NONE}>
          <Text>
            Dit is het{' '}
            <strong className="font-bold">
              {previous ? 'nieuwste' : 'nieuwste (en enige)'} Stamblad
            </strong>
            .
            {previous && (
              <>
                {' '}
                <Link href={`/stamblad/${previous.slug}`}>Klik hier</Link> om het vorige Stamblad (
                {previous.slug}) te bekijken.
              </>
            )}
          </Text>

          {previous && <Text>Alleen de laatste twee Stambladen kunnen bekeken worden.</Text>}
        </Column>
      )}
      {!isLatest && latest && (
        <Text>
          <Link href={`/stamblad/${latest.slug}`}>Klik hier</Link> om het nieuwste Stamblad (
          {latest.slug}) te bekijken.
        </Text>
      )}

      <Image src={image.url} alt={image.alt} height={Height.LARGE} />

      <Column gap={Gap.MEDIUM}>
        <Column gap={Gap.SMALL}>
          {(program.important?.description || hasImportantDates) && (
            <Column>
              <Title>Belangrijk</Title>
              <Subtitle>Belangrijke informatie, datums en activiteiten</Subtitle>

              {program.important?.description && <RichText data={program.important.description} />}
            </Column>
          )}

          {hasImportantDates && (
            <List>
              {importantDates.map((importantDate, index) => {
                const date = formatDates(
                  importantDate.endDate
                    ? [new Date(importantDate.startDate), new Date(importantDate.endDate)]
                    : [new Date(importantDate.startDate)],
                  (d) => formatDate(d, true),
                )
                return (
                  <Item key={`important-date-${index}`}>
                    <strong className="font-bold">{date ?? 'Datum'}:</strong>{' '}
                    {importantDate.title ?? 'Titel'}
                    {importantDate.description && (
                      <>
                        <br />
                        <p className="italic">{importantDate.description ?? 'Beschrijving'}</p>
                      </>
                    )}
                  </Item>
                )
              })}
            </List>
          )}
        </Column>

        <Column gap={Gap.SMALL}>
          <Column>
            <Title>Afdelingen</Title>
            <Subtitle>
              Het Stamblad voor {groups.length} {groups.length === 1 ? 'afdeling' : 'afdelingen'}
            </Subtitle>
            <Text>Klik op een afdeling om het Stamblad voor de groep te bekijken.</Text>
          </Column>

          {groups.length <= 0 && <Text>Geen afdelingen gevonden...</Text>}

          {groups.length > 0 && (
            <Grid size={Size.LARGE} gap={Gap.LARGE}>
              {groups.map(async (group, index) => {
                if (typeof group === 'string') return null
                const image = await getImage(group.image)

                return (
                  <Card
                    key={`group-${index}`}
                    title={`Stamblad voor de ${group.title}`}
                    description={`${group.minAge} tot ${group.maxAge} jaar`}
                    href={`/stamblad/${program.slug}/${group.slug}`}
                    image={{ src: image.url, alt: image.alt, height: Height.LARGE }}
                  />
                )
              })}
            </Grid>
          )}
        </Column>
      </Column>
    </Column>
  )
}
