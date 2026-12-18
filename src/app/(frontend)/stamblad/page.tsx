import Card from '@/app/(frontend)/stamblad/card'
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
  const programs = [await getLatestProgram(), await getPreviousProgram()]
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
        <Text>Dit zijn de twee laatste gepubliceerde Stambladen.</Text>
      </Element>

      {programs.length <= 0 && <Text>Geen Stambladen gevonden</Text>}

      {programs.length > 0 && (
        <Grid size={Size.LARGE} gap={Gap.LARGE}>
          {programs.map((program, index) => {
            if (!image.url) return null

            return (
              <Card
                key={`program-${index}`}
                program={{
                  title: index === 0 ? 'Laatste Stamblad' : 'Vorige Stamblad',
                  slug: program.slug,
                }}
                description={`Stamblad ${program.title}`}
                image={{ src: image.url, alt: image.alt }}
              />
            )
          })}
        </Grid>
      )}
    </Column>
  )
}
