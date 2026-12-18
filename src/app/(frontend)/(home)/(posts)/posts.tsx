import { getLatestPosts } from '@/repositories/posts'
import Post from '@/app/(frontend)/(home)/(posts)/post'
import Grid from '@/components/layout/grid/grid'
import { Size } from '@/components/layout/grid/size'
import { Gap } from '@/components/layout/gap'
import { getImage } from '@/repositories/images'
import Text from '@/components/text'

interface Props {
  postsCount: number
}

export default async function Posts({ postsCount }: Props) {
  const posts = await getLatestPosts(postsCount)
  if (posts.totalDocs <= 0) return <Text>Geen berichten gevonden.</Text>

  return (
    <Grid size={Size.LARGE} gap={Gap.LARGE}>
      {posts.docs.map(async ({ title, slug, date, image: rawImage }) => {
        const image = await getImage(rawImage)
        if (!image.url) throw new Error('Image URL not found')
        return (
          <Post
            key={slug}
            title={title}
            slug={slug}
            date={new Date(date)}
            image={{ src: image.url, alt: image.alt }}
          />
        )
      })}
    </Grid>
  )
}
