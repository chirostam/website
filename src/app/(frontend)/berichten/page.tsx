import Column from '@/components/layout/flex/column'
import Grid from '@/components/layout/grid/grid'
import Link from '@/components/link'
import Heading from '@/components/heading'
import { Gap } from '@/components/layout/gap'
import { Size } from '@/components/layout/grid/size'
import { getPosts } from '@/repositories/posts'
import Post from '@/app/(frontend)/(home)/post'
import { getImage } from '@/repositories/images'
import { Metadata } from 'next'
import Text from '@/components/text'
import Card from '@/components/card'
import { formatDate } from '@/lib/format'

export const metadata: Metadata = { title: 'Berichten' }

export default async function PostsPage() {
  const posts = await getPosts()
  const years = Object.keys(posts).sort((a, b) => b.localeCompare(a))

  return (
    <Column gap={Gap.SMALL}>
      <Link href="/" target="_self">
        ← Home
      </Link>

      {years.length > 0 ? (
        years.map((year) => (
          <Column key={year}>
            <Heading>Chirojaar {year}</Heading>

            <Grid gap={Gap.LARGE} size={Size.LARGE}>
              {posts[year].length > 0 ? (
                posts[year].map(async (post, index) => {
                  const image = await getImage(post.image)

                  return (
                    <Card
                      key={`post-${index}`}
                      title={post.title ?? "Titel"}
                      description={formatDate(new Date(post.date ?? Date.now()))}
                      href={`/berichten/${post.slug}`}
                      image={{ src: image.url, alt: image.alt }}
                    />
                  )
                })
              ) : (
                <Text>Geen berichten gevonden...</Text>
              )}
            </Grid>
          </Column>
        ))
      ) : (
        <Text>Geen berichten gevonden...</Text>
      )}
    </Column>
  )
}
