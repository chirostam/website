import Card from '@/components/card'
import Heading from '@/components/heading'
import { Image } from '@/components/image/image'
import Column from '@/components/layout/flex/column'
import { Gap } from '@/components/layout/gap'
import Grid from '@/components/layout/grid/grid'
import { Size } from '@/components/layout/grid/size'
import Link from '@/components/link'
import { RichText } from '@/components/rich-text'
import Subtitle from '@/components/sub-title'
import { linkToHref } from '@/fields/link'
import { formatDate } from '@/lib/format'
import { getImage } from '@/repositories/images'
import { getPost } from '@/repositories/posts'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { cache } from 'react'

const getPostCached = cache(getPost)

interface Props {
  params: Promise<{ year: string; slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year, slug } = await params
  const post = await getPostCached(year, slug)

  if (!post) return { title: 'Berichten - Bericht niet gevonden' }
  const title = `Berichten - ${post.title}`
  return { title }
}

export default async function PostPage({ params }: Props) {
  const { year, slug } = await params
  const post = await getPostCached(year, slug)
  if (!post) notFound()

  const image = await getImage(post.image)

  return (
    <Column gap={Gap.SMALL}>
      <Link href="/berichten">← Berichten</Link>

      <Column gap={Gap.NONE}>
        <Heading>{post.title ?? 'Titel'}</Heading>
        <Subtitle>
          {post.date
            ? `${formatDate(new Date(post.date))} (Chirojaar ${post.academicYear})`
            : 'Datum'}
        </Subtitle>
      </Column>

      <RichText data={post.content} />

      {post.links && post.links.length > 0 ? (
        <Grid size={Size.LARGE} gap={Gap.LARGE}>
          {post.links.map(async (link, index) => {
            const image = await getImage(link.image)
            const href = linkToHref(link)

            return (
              <Card
                key={`link-card-${index}`}
                title={link.title ?? 'Titel'}
                description={href ?? 'URL'}
                href={href ?? '#'}
                image={{ src: image.url, alt: image.alt }}
              />
            )
          })}
        </Grid>
      ) : (
        <Image src={image.url} alt={image.alt} width={image.width} height={image.height} />
      )}
    </Column>
  )
}
