import { Page } from '@/lib/pages'
import configPromise from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

export function getPage(slug: Exclude<Page, Page.PROGRAM>) {
  return unstable_cache(
    async () => {
      const payload = await getPayload({ config: configPromise })
      return payload.findGlobal({ slug })
    },
    ['pages', slug],
    { tags: [`pages_${slug}`] },
  )()
}
