import Column from '@/components/layout/flex/column'
import Grid from '@/components/layout/grid/grid'
import Link from '@/components/link'
import Heading from '@/components/heading'
import { Gap } from '@/components/layout/gap'
import { Size } from '@/components/layout/grid/size'
import { getPosts } from '@/repositories/posts'
import Post from '@/app/(frontend)/(home)/(posts)/post'
import { getImage } from '@/repositories/images'
import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Berichten' }

export default async function PostsPage() {
  const posts = await getPosts()
  const years = Object.keys(posts).sort((a, b) => b.localeCompare(a))

  return (
    <Column gap={Gap.SMALL}>
      <Link href="/" target="_self">
        ← Home
      </Link>

      {years.map((year) => (
        <Column key={year}>
          <Heading>Chirojaar {year}</Heading>

          <Grid gap={Gap.LARGE} size={Size.LARGE}>
            {posts[year].map(async (post) => {
              const image = await getImage(post.image)
              if (!image.url) throw new Error('Image URL not found')

              return (
                <Post
                  key={post.id}
                  slug={post.slug}
                  title={post.title}
                  date={new Date(post.date)}
                  image={{ src: image.url, alt: image.alt }}
                />
              )
            })}
          </Grid>
        </Column>
      ))}
    </Column>
  )
}
