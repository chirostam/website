import configPromise from '@payload-config'
import { getPayload } from 'payload'

export async function getActivities() {
  const payload = await getPayload({ config: configPromise })

  return await payload.find({
    collection: 'activities',
    sort: 'start-date',
  })
}
