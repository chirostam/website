import { revalidateTag } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

export const RevalidateGroupsAfterChange: CollectionAfterChangeHook = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (context.disableRevalidate) return doc

  payload.logger.info('Revalidating groups / group_' + doc.slug)
  revalidateTag('groups', 'max')
  revalidateTag(`group_${doc.slug}`, 'max')

  if (previousDoc?.slug && previousDoc.slug !== doc.slug)
    revalidateTag(`group_${previousDoc.slug}`, 'max')

  return doc
}

export const RevalidateGroupsAfterDelete: CollectionAfterDeleteHook = ({
  doc,
  req: { payload, context },
}) => {
  if (context.disableRevalidate) return doc

  payload.logger.info('Revalidating groups / group_' + doc.slug)
  revalidateTag('groups', 'max')
  revalidateTag(`group_${doc.slug}`, 'max')

  return doc
}
