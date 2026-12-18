import configPromise from '@payload-config'
import { getPayload } from 'payload'

export async function getLatestPosts(limit: number) {
  const payload = await getPayload({ config: configPromise })

  return await payload.find({
    collection: 'posts',
    limit,
    sort: '-date',
    depth: 1,
  })
}

export async function getPost(slug: string) {
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
  })

  return result.docs[0] ?? null
}

export async function getPosts() {
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'posts',
    sort: '-date',
    depth: 1,
  })

  return result.docs.reduce(
    (acc, post) => {
      const academicYear = getAcademicYear(new Date(post.date))
      ;(acc[academicYear] ??= []).push(post)
      return acc
    },
    {} as Record<string, typeof result.docs>,
  )
}

function getAcademicYear(date: Date): string {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  return month >= 9 ? `${year}-${year + 1}` : `${year - 1}-${year}`
}
