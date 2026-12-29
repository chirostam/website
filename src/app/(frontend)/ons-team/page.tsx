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
import { RichText } from '@/components/rich-text'
import { Height } from '@/components/layout/dimensions'

export const metadata: Metadata = { title: 'Ons Team' }

export default async function OurTeamPage() {
  const groups = await getGroups()
  const page = (await getPage(Page.OUR_TEAM)) as OurTeamPageType
  const image = await getImage(page.supervisors.image)

  return (
    <>
      <Column gap={Gap.SMALL}>
        <Element title="Informatie">
          <Text>
            Onze leden zijn verdeeld in {groups.length} afdelingen, zo zit iedereen samen met
            leeftijdsgenoten en ontstaan er sterke vriendschappen.
          </Text>
        </Element>

        {groups.length <= 0 && <Text>Geen afdelingen gevonden...</Text>}

        {groups.length > 0 && (
          <Grid size={Size.LARGE} gap={Gap.LARGE}>
            {groups.map(async (group, index) => {
              const image = await getImage(group.image)

              return (
                <Card
                  key={`group-${index}`}
                  title={group.title}
                  description={`${group.minAge} tot ${group.maxAge} jaar`}
                  href={`/ons-team/${group.slug}`}
                  image={{ src: image.url, alt: image.alt, height: Height.LARGE }}
                />
              )
            })}
          </Grid>
        )}
      </Column>

      <Element
        title="De Leidingsploeg"
        image={{ src: image.url, alt: image.alt, width: image.width, height: image.height }}
      >
        <RichText data={page.supervisors.info} />
      </Element>

      <Element title="De Groepsleiding">
        <RichText data={page.headSupervisors} />
      </Element>

      <Element title="De VB's">
        <RichText data={page.adultSupervisors} />
      </Element>
    </>
  )
}
