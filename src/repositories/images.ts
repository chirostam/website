import { getPayload } from 'payload'
import config from '@payload-config'
import type { Media } from '@/payload-types'

export type ResolvedImage = {
  url: string
  alt: string
  width: number
  height: number
}

const PLACEHOLDER: ResolvedImage = {
  url: 'https://placehold.co/1280x720.png',
  alt: 'Placeholder Image',
  width: 1280,
  height: 720,
}

export async function getImage(
  image: string | Media | undefined | null,
): Promise<ResolvedImage> {
  if (!image) return PLACEHOLDER
  if (typeof image !== 'string') return toResolvedImage(image)

  const payload = await getPayload({ config })
  try {
    const entry = await payload.findByID({ collection: 'media', id: image })
    return toResolvedImage(entry)
  } catch {
    return PLACEHOLDER
  }
}

function toResolvedImage(media: Media): ResolvedImage {
  if (!media.url) return PLACEHOLDER
  return {
    url: media.url,
    alt: media.alt ?? PLACEHOLDER.alt,
    width: media.width ?? PLACEHOLDER.width,
    height: media.height ?? PLACEHOLDER.height,
  }
}
