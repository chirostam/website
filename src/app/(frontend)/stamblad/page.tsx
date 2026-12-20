import Card from '@/components/card'
import Element from '@/components/element/element'
import Column from '@/components/layout/flex/column'
import { Gap } from '@/components/layout/gap'
import Grid from '@/components/layout/grid/grid'
import { Size } from '@/components/layout/grid/size'
import Text from '@/components/text'
import { getImage } from '@/repositories/images'
import { getLatestProgram, getPreviousProgram } from '@/repositories/program'
import { getSiteSettings } from '@/repositories/site-settings'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Stambladen' }

export default async function ProgramsPage() {
  const [latest, previous] = await Promise.all([getLatestProgram(), getPreviousProgram()])
  const programs = [latest, previous].filter(
    (program): program is NonNullable<typeof program> => program != null,
  )
  const settings = await getSiteSettings()
  const image = await getImage(settings.programImage)

  return (
    <Column gap={Gap.SMALL}>
      <Element title="Informatie">
        <Text>
          Het Stamblad is ons tweemaandelijks boekje dat we na de Chirozondag uitdelen. Hier vind je
          de maandprogramma’s van alle afdelingen, nuttige info, oproepen voor ouders en info over
          belangrijke activiteiten.
        </Text>

        {programs.length > 0 && <Text>Dit zijn de twee laatste gepubliceerde Stambladen.</Text>}
      </Element>

      {programs.length <= 0 ? (
        <Text>Geen Stambladen gevonden...</Text>
      ) : (
        <Grid size={Size.LARGE} gap={Gap.LARGE}>
          {programs.map((program, index) => {
            return (
              <Card
                key={`program-${index}`}
                title={index === 0 ? 'Laatste Stamblad' : 'Vorige Stamblad'}
                description={`Stamblad ${program.title}`}
                href={`/stamblad/${program.slug}`}
                image={{ src: image.url, alt: image.alt }}
              />
            )
          })}
        </Grid>
      )}
    </Column>
  )
}
