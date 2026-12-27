import { HOUR } from '@/lib/cache'
import { Group } from '@/payload-types'
import configPromise from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

const findRecentPrograms = unstable_cache(
  async () => {
    const payload = await getPayload({ config: configPromise })

    const { docs } = await payload.find({
      collection: 'programs',
      sort: '-sortKey',
      limit: 2,
      depth: 1,
    })

    return docs
  },
  ['programs'],
  { tags: ['programs'], revalidate: HOUR },
)

export async function getLatestProgram() {
  return (await findRecentPrograms())[0] ?? null
}

export async function getPreviousProgram() {
  return (await findRecentPrograms())[1] ?? null
}

export function getProgram(slug: string) {
  return unstable_cache(
    async () => {
      const payload = await getPayload({ config: configPromise })

      const { docs } = await payload.find({
        collection: 'programs',
        where: { slug: { equals: slug } },
        limit: 1,
        depth: 1,
      })

      return docs[0] ?? null
    },
    ['program', slug],
    { tags: [`program_${slug}`], revalidate: HOUR },
  )()
}

export async function getProgramForGroup(programSlug: string, groupSlug: string) {
  const program = await getProgram(programSlug)
  if (!program) return null

  const { groups, ...rest } = program
  const group = groups?.find(
    ({ group }) => typeof group === 'object' && group?.slug === groupSlug,
  )

  return group ? { ...rest, group } : null
}
