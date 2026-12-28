import { HOUR } from '@/lib/cache'
import configPromise from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

export const getRecentProgramSlugs = unstable_cache(
  async () => {
    const payload = await getPayload({ config: configPromise })

    const { docs } = await payload.find({
      collection: 'programs',
      sort: '-sortKey',
      limit: 2,
      depth: 0,
      pagination: false,
      select: { slug: true },
    })

    return docs.map((doc) => doc.slug)
  },
  ['recent-program-slugs'],
  { tags: ['programs'], revalidate: HOUR },
)

export async function getLatestProgramSlug() {
  return (await getRecentProgramSlugs())[0] ?? null
}

function getProgram(slug: string) {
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

export async function getAvailableProgram(slug: string) {
  const [latestSlug, previousSlug] = await getRecentProgramSlugs()
  if (slug !== latestSlug && slug !== previousSlug) return null

  const program = await getProgram(slug)
  if (!program) return null

  return { program, isLatest: slug === latestSlug, latest: { title: "", slug: latestSlug}, previous: {title: "", slug: previousSlug} }
}

export async function getProgramForGroup(programSlug: string, groupSlug: string) {
  const available = await getAvailableProgram(programSlug)
  if (!available) return null

  const { groups, ...rest } = available.program
  const group = groups?.find(
    ({ group }) => typeof group === 'object' && group?.slug === groupSlug,
  )

  return group ? { ...rest, group } : null
}
