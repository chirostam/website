import { HOUR } from '@/lib/cache'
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

export function getPost(slug: string) {
  return unstable_cache(
    async () => {
      const payload = await getPayload({ config: configPromise })

      const { docs } = await payload.find({
        collection: 'posts',
        where: { slug: { equals: slug } },
        limit: 1,
        depth: 1,
      })

      return docs[0] ?? null
    },
    ['post', slug],
    { tags: [`post_${slug}`], revalidate: HOUR },
  )()
}

function getAcademicYear(date: Date): string {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  return month >= 9 ? `${year}-${year + 1}` : `${year - 1}-${year}`
}
