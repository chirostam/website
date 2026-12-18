import { revalidateTag } from 'next/cache'
import type { GlobalAfterChangeHook } from 'payload'

export const RevalidateSiteSettings: GlobalAfterChangeHook = ({
  doc,
  req: { payload, context },
}) => {
  if (context.disableRevalidate) return doc

  payload.logger.info('Revalidating global_siteSettings')
  revalidateTag('global_siteSettings', 'max')

  return doc
}
