import { revalidateTag } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

const postTag = (academicYear: string, slug: string) =>
  `post_${academicYear}_${slug}`

function revalidatePost(academicYear: string, slug: string) {
  revalidateTag(postTag(academicYear, slug), "max")
}

export const RevalidatePostsAfterChange: CollectionAfterChangeHook = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (context.disableRevalidate) return doc

  payload.logger.info(`Revalidating posts / ${postTag(doc.academicYear, doc.slug)}`)
  revalidateTag('posts', "max")
  revalidatePost(doc.academicYear, doc.slug)

  const moved =
    previousDoc?.slug &&
    (previousDoc.slug !== doc.slug || previousDoc.academicYear !== doc.academicYear)

  if (moved) revalidatePost(previousDoc.academicYear, previousDoc.slug)

  return doc
}

export const RevalidatePostsAfterDelete: CollectionAfterDeleteHook = ({
  doc,
  req: { payload, context },
}) => {
  if (context.disableRevalidate) return doc

  payload.logger.info(`Revalidating posts / ${postTag(doc.academicYear, doc.slug)}`)
  revalidateTag('posts', 'max')
  revalidatePost(doc.academicYear, doc.slug)

  return doc
}
