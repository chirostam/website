import { HOUR } from '@/lib/cache'
import configPromise from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

export const getRecentPrograms = unstable_cache(
  async () => {
    const payload = await getPayload({ config: configPromise })

    const { docs } = await payload.find({
      collection: 'programs',
      sort: '-sortKey',
      limit: 2,
      depth: 0,
      pagination: false,
      select: { slug: true, title: true },
    })

    const programs = docs.map(({ slug, title }) => ({ slug, title }))

    return [programs.at(0) ?? null, programs.at(1) ?? null] as const
  },
  ['recent-programs-v2'],
  { tags: ['programs'], revalidate: HOUR },
)

export async function getLatestProgramSlug() {
  return (await getRecentPrograms())[0]?.slug ?? null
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
  const [latest, previous] = await getRecentPrograms()
  if (slug !== latest?.slug && slug !== previous?.slug) return null

  const program = await getProgram(slug)
  if (!program) return null

  return { program, isLatest: slug === latest?.slug, latest, previous }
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
