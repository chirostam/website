import Column from '@/components/layout/flex/column'
import { Gap } from '@/components/layout/gap'
import Link from '@/components/link'
import Text from '@/components/text'
import { formatDate, formatDates } from '@/lib/format'
import { Image } from '@/components/image/image'

interface Props {
  items: {
    id: string | number
    title: string
    startDate: string | Date
    endDate?: string | Date | null
    description?: string | null
    link?: { title: string; href: string; target?: '_self' | '_blank' } | null
    image?: { url: string; alt: string; width: number; height: number } | null
  }[]
  showTime?: boolean
}

function isInPast(date: Date, showTime: boolean) {
  if (!showTime) date.setHours(23, 59, 59, 999)
  return date.getTime() < Date.now()
}

export default function Timeline({ items, showTime = true }: Props) {
  if (items.length === 0) return null

  const sorted = [...items].sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
  )

  return (
    <ul className="border-s-2 border-slate-200 flex flex-col gap-4">
      {sorted.map(({ id, title, startDate, endDate, description, link, image }) => {
        const pastActivity = isInPast(endDate ? new Date(endDate) : new Date(startDate), showTime)

        return (
          <li className={`ml-4 ${pastActivity ? 'opacity-80' : ''}`} key={id}>
            <Column gap={Gap.SMALL}>
              <Column gap={Gap.NONE}>
                <p className="text-sm font-bold text-slate-500">
                  {formatDates(
                    endDate ? [new Date(startDate), new Date(endDate)] : [new Date(startDate)],
                    showTime ? (d) => formatDate(d, true) : undefined,
                  ) ?? 'Datum'}
                </p>

                <h3
                  className={`text-xl font-bold text-slate-700 ${pastActivity ? 'line-through decoration-2' : ''}`}
                >
                  {title}
                </h3>
                {(description || link) && (
                  <Text>
                    {description}
                    {link && (
                      <>
                        {description && <br />}
                        <Link href={link.href} target={link.target}>
                          {link.title}
                        </Link>
                      </>
                    )}
                  </Text>
                )}
              </Column>

              {image && (
                <Image src={image.url} alt={image.alt} width={image.width} height={image.height} maxWidth={400} />
              )}
            </Column>
          </li>
        )
      })}
    </ul>
  )
}
