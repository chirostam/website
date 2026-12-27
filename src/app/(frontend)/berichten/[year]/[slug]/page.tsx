import { getPost } from '@/repositories/posts'
import { notFound } from 'next/navigation'
import Column from '@/components/layout/flex/column'
import Link from '@/components/link'
import Heading from '@/components/heading'
import { formatDate } from '@/lib/format'
import { Gap } from '@/components/layout/gap'
import { RichText } from '@/components/rich-text'
import Image from '@/components/image'
import { getImage } from '@/repositories/images'
import { Height } from '@/components/layout/dimensions'
import { Metadata, ResolvingMetadata } from 'next'
import { cache } from 'react'
import Grid from '@/components/layout/grid/grid'
import { Size } from '@/components/layout/grid/size'
import Card from '@/components/card'
import { linkToHref } from '@/fields/link'
import { getAcademicYear } from '@/lib/date'
import Subtitle from '@/components/sub-title'

const getPostCached = cache(getPost)

interface Props {
  params: Promise<{ year: string; slug: string }>
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { year, slug } = await params
  const post = await getPostCached(year, slug)
  const { title: parentTitle } = await parent
  const siteTitle = parentTitle?.absolute

  if (!post) return { title: `${siteTitle} - Bericht niet gevonden` }
  const title = `${siteTitle} - Berichten - ${post.title}`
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
        <Image src={image.url} alt={image.alt} height={Height.EXTRA_LARGE} />
      )}
    </Column>
  )
}
