import { Page } from '@/lib/pages'
import configPromise from '@payload-config'
import { getPayload } from 'payload'

export async function getPage(slug: Page) {
  const payload = await getPayload({ config: configPromise })
  return await payload.findGlobal({ slug })
}
