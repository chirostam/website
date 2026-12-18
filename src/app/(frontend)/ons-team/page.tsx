import Element from '@/components/element/element'
import { Gap } from '@/components/layout/gap'
import Grid from '@/components/layout/grid/grid'
import { Size } from '@/components/layout/grid/size'
import { Metadata } from 'next'
import Card from '@/components/card'
import { getImage } from '@/repositories/images'
import Text from '@/components/text'
import { getGroups } from '@/repositories/groups'
import Column from '@/components/layout/flex/column'
import { getPage } from '@/repositories/pages'
import { Page } from '@/lib/pages'
import { OurTeamPage as OurTeamPageType } from '@/payload-types'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { RichTextConverters } from '@/components/rich-text'

export const metadata: Metadata = { title: 'Inschrijven' }

export default async function OurTeamPage() {
  const groups = await getGroups()
  const page = (await getPage(Page.OUR_TEAM)) as OurTeamPageType

  return (
    <>
      <Column gap={Gap.SMALL}>
        <Element title="Informatie">
          Onze leden zijn verdeeld in {groups.length} afdelingen, zo zit iedereen samen met
          leeftijdsgenoten en ontstaan er sterke vriendschappen.
        </Element>

        {groups.length <= 0 && <Text>Geen Stambladen gevonden</Text>}

        {groups.length > 0 && (
          <Grid size={Size.LARGE} gap={Gap.LARGE}>
            {groups.map(async (group, index) => {
              const image = await getImage(group.image)
              if (!image.url) return null

              return (
                <Card
                  key={`group-${index}`}
                  title={group.title}
                  description={`${group.minAge} tot ${group.maxAge} jaar`}
                  href={`/ons-team/${group.slug}`}
                  image={{ src: image.url, alt: image.alt }}
                />
              )
            })}
          </Grid>
        )}
      </Column>

      <Element title="De Leidingsploeg">
        <RichText data={page.supervisors} converters={RichTextConverters} />
      </Element>

      <Element title="De Groepsleiding">
        <RichText data={page.headSupervisors} converters={RichTextConverters} />
      </Element>

      <Element title="De VB's">
        <RichText data={page.adultSupervisors} converters={RichTextConverters} />
      </Element>
    </>
  )
}
