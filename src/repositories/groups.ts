import configPromise from '@payload-config'
import { getPayload } from 'payload'

export async function getGroups() {
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'groups',
    sort: 'minAge',
  })

  return result.docs
}

export async function getGroup(slug: string) {
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'groups',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
  })

  return result.docs[0] ?? null
}
