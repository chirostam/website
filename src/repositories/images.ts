import { getPayload } from 'payload'
import config from '@payload-config'
import type { Media } from '@/payload-types'

export async function getImage(image: string | Media | undefined | null): Promise<Media> {
  if (!image) throw new Error('Image not found')

  if (typeof image === 'string') {
    const payload = await getPayload({ config })

    return await payload.findByID({
      collection: 'media',
      id: image,
    })
  }

  return image
}
