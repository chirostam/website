import { revalidateTag } from 'next/cache'
import type { GlobalAfterChangeHook } from 'payload'

export const RevalidatePageGlobal: GlobalAfterChangeHook = ({
  doc,
  global,
  req: { payload, context },
}) => {
  if (context.disableRevalidate) return doc

  const tag = `pages_${global.slug}`
  payload.logger.info(`Revalidating ${tag}`)
  revalidateTag(tag, 'max')

  return doc
}
