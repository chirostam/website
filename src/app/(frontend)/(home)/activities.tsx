import Column from '@/components/layout/flex/column'
import { Gap } from '@/components/layout/gap'
import Link from '@/components/link'
import Text from '@/components/text'
import { linkToHref } from '@/fields/link'
import { formatDates } from '@/lib/format'
import { HomePage } from '@/payload-types'

interface Props {
  activities: HomePage['activities']
}

export default async function Activities({ activities }: Props) {
  if (!activities || activities.length <= 0)
    return <Text>Geen activiteiten gevonden voor dit Chirojaar.</Text>

  return (
    <ul className="border-s-2 border-slate-200 flex flex-col gap-8">
      {activities.map(({ id, info, link }) => (
        <li className="ml-4" key={`activity-${id}`}>
          <Column gap={Gap.NONE}>
            <p className="text-sm font-bold text-slate-500">
              {formatDates(
                info.endDate
                  ? [new Date(info.startDate), new Date(info.endDate)]
                  : [new Date(info.startDate)],
              )}
            </p>
            <h3 className="text-xl font-bold text-slate-700">{info.title}</h3>
            <Text>
              {info.description} <Link href={linkToHref(link)}>{link.title}</Link>
            </Text>
          </Column>
        </li>
      ))}
    </ul>
  )
}
