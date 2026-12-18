import { revalidateTag } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

export const RevalidateProgramsAfterChange: CollectionAfterChangeHook = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (context.disableRevalidate) return doc

  payload.logger.info('Revalidating programs / program_' + doc.slug)
  revalidateTag('programs', 'max')
  revalidateTag(`program_${doc.slug}`, 'max')

  if (previousDoc?.slug && previousDoc.slug !== doc.slug)
    revalidateTag(`program_${previousDoc.slug}`, 'max')

  return doc
}

export const RevalidateProgramsAfterDelete: CollectionAfterDeleteHook = ({
  doc,
  req: { payload, context },
}) => {
  if (context.disableRevalidate) return doc

  payload.logger.info('Revalidating programs / program_' + doc.slug)
  revalidateTag('programs', 'max')
  revalidateTag(`program_${doc.slug}`, 'max')

  return doc
}
