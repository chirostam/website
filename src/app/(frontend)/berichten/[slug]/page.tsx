import { getPost } from '@/repositories/posts'
import { notFound } from 'next/navigation'
import Column from '@/components/layout/flex/column'
import Link from '@/components/link'
import Heading from '@/components/heading'
import Subheading from '@/components/subheading'
import { formatDate } from '@/lib/format'
import { Gap } from '@/components/layout/gap'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { RichTextConverters } from '@/components/rich-text'
import Image from '@/components/image'
import { getImage } from '@/repositories/images'
import { Height } from '@/components/layout/dimensions'
import { Metadata, ResolvingMetadata } from 'next'
import { cache } from 'react'

const getPostCached = cache(getPost)

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostCached(slug)
  const { title: parentTitle } = await parent
  const siteTitle = parentTitle?.absolute

  if (!post) return { title: `${siteTitle} - Bericht niet gevonden` }
  const title = `${siteTitle} - Berichten - ${post.title}`
  return { title }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPostCached(slug)
  if (!post) notFound()

  const image = await getImage(post.image)
  if (!image.url) throw new Error('Image URL not found')

  return (
    <Column gap={Gap.SMALL}>
      <Link href="/berichten" target="_self">
        ← Berichten
      </Link>

      <Column gap={Gap.NONE}>
        <Heading>{post.title}</Heading>
        <Subheading>{formatDate(new Date(post.date))}</Subheading>
      </Column>

      <RichText data={post.content} converters={RichTextConverters} />
      <Image src={image.url} alt={image.alt} height={Height.LARGE} />
    </Column>
  )
}
