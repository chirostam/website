import { HOUR } from '@/lib/cache'
import configPromise from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

export const getSiteSettings = unstable_cache(
  async () => {
    const payload = await getPayload({ config: configPromise })
    return payload.findGlobal({ slug: 'siteSettings' })
  },
  ['global', 'siteSettings'],
  { tags: ['global_siteSettings'], revalidate: HOUR },
)
