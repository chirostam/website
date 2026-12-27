import { HOUR } from '@/lib/cache'
import { getAcademicYear } from '@/lib/date'
import configPromise from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

const findPosts = unstable_cache(
  async () => {
    const payload = await getPayload({ config: configPromise })

    const { docs } = await payload.find({
      collection: 'posts',
      sort: '-date',
      depth: 1,
      pagination: false,
      select: { content: false },
    })

    return docs
  },
  ['posts'],
  { tags: ['posts'], revalidate: HOUR },
)

export async function getLatestPosts(limit: number) {
  return (await findPosts()).slice(0, limit)
}

export async function getPosts() {
  const docs = await findPosts()

  return docs.reduce(
    (acc, post) => {
      const academicYear = getAcademicYear(new Date(post.date))
      ;(acc[academicYear] ??= []).push(post)
      return acc
    },
    {} as Record<string, typeof docs>,
  )
}

export function getPost(academicYear: string, slug: string) {
  return unstable_cache(
    async () => {
      const payload = await getPayload({ config: configPromise })

      const { docs } = await payload.find({
        collection: 'posts',
        where: {
          and: [{ academicYear: { equals: academicYear } }, { slug: { equals: slug } }],
        },
        limit: 1,
        depth: 1,
      })

      return docs[0] ?? null
    },
    ['post', academicYear, slug],
    { tags: [`post_${academicYear}_${slug}`], revalidate: HOUR },
  )()
}
