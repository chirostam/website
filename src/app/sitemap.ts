export const dynamic = 'force-dynamic'
import type { MetadataRoute } from 'next'
import { INTERNAL_PAGES, PAGES, Page } from '@/lib/pages' // adjust path
import { getGroups } from '@/repositories/groups'
import { getLatestProgram, getPreviousProgram } from '@/repositories/program'
import { getPosts } from '@/repositories/posts'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://chirostam.com'
const POSTS_PATH = '/berichten'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [groups, latestProgram, previousProgram, postsByYear] = await Promise.all([
    getGroups(),
    getLatestProgram(),
    getPreviousProgram(),
    getPosts(),
  ])

  const posts = Object.values(postsByYear).flat()

  const staticPages: MetadataRoute.Sitemap = INTERNAL_PAGES.map((page) => ({
    url: new URL(page.value, BASE_URL).toString(),
    lastModified: new Date(),
    changeFrequency: page === PAGES[Page.HOME] ? 'weekly' : 'monthly',
    priority: page === PAGES[Page.HOME] ? 1 : 0.8,
  }))

  const postsIndexPage: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}${POSTS_PATH}`,
      lastModified: posts[0] ? new Date(posts[0].updatedAt) : new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ]

  const groupPages: MetadataRoute.Sitemap = groups.map((group) => ({
    url: `${BASE_URL}${PAGES[Page.OUR_TEAM].value}/${group.slug}`,
    lastModified: new Date(group.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  const programPages: MetadataRoute.Sitemap = [latestProgram, previousProgram]
    .filter((program) => program !== null)
    .map((program) => ({
      url: `${BASE_URL}${PAGES[Page.PROGRAM].value}/${program.slug}`,
      lastModified: new Date(program.updatedAt),
      changeFrequency: 'monthly',
      priority: 0.6,
    }))

  const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}${POSTS_PATH}/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: 'yearly',
    priority: 0.5,
  }))

  return [
    ...staticPages,
    ...postsIndexPage,
    ...groupPages,
    ...programPages,
    ...postPages,
  ]
}
