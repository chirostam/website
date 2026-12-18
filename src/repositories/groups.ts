import { HOUR } from '@/lib/cache'
import configPromise from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

export const getGroups = unstable_cache(
  async () => {
    const payload = await getPayload({ config: configPromise })

    const { docs } = await payload.find({
      collection: 'groups',
      sort: 'minAge',
      pagination: false,
    })

    return docs
  },
  ['groups'],
  { tags: ['groups'], revalidate: HOUR },
)

export function getGroup(slug: string) {
  return unstable_cache(
    async () => {
      const payload = await getPayload({ config: configPromise })

      const { docs } = await payload.find({
        collection: 'groups',
        where: { slug: { equals: slug } },
        limit: 1,
        depth: 1,
      })

      return docs[0] ?? null
    },
    ['group', slug],
    { tags: [`group_${slug}`], revalidate: HOUR },
  )()
}
