import { revalidateTag } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

export const RevalidatePostsAfterChange: CollectionAfterChangeHook = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (context.disableRevalidate) return doc

  payload.logger.info('Revalidating posts / post_' + doc.slug)
  revalidateTag('posts', 'max')
  revalidateTag(`post_${doc.slug}`, 'max')

  if (previousDoc?.slug && previousDoc.slug !== doc.slug)
    revalidateTag(`post_${previousDoc.slug}`, 'max')

  return doc
}

export const RevalidatePostsAfterDelete: CollectionAfterDeleteHook = ({
  doc,
  req: { payload, context },
}) => {
  if (context.disableRevalidate) return doc

  payload.logger.info('Revalidating posts / post_' + doc.slug)
  revalidateTag('posts', 'max')
  revalidateTag(`post_${doc.slug}`, 'max')

  return doc
}
