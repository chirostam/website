import configPromise from '@payload-config'
import { getPayload } from 'payload'

export async function getSiteSettings() {
  const payload = await getPayload({ config: configPromise })
  return await payload.findGlobal({ slug: 'siteSettings' })
}
