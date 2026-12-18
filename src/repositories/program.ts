import configPromise from '@payload-config'
import { getPayload } from 'payload'

export async function getLatestProgram() {
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'programs',
    sort: '-sortKey',
    limit: 1,
    depth: 1,
  })

  return result.docs[0] ?? null
}

export async function getPreviousProgram() {
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'programs',
    sort: '-sortKey',
    limit: 2,
    depth: 1,
  })

  return result.docs[1] ?? null
}

export async function getProgram(slug: string) {
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'programs',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
  })

  return result.docs[0] ?? null
}
