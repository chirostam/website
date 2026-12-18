import { Gap } from '@/components/layout/gap'
import Image from '@/components/image'
import { formatDate } from '@/lib/format'
import Column from '@/components/layout/flex/column'
import { Height } from '@/components/layout/dimensions'
import React from 'react'
import Link from 'next/link'

interface Props {
  title: string
  date: Date
  slug: string
  image: {
    src: string
    alt: string
  }
}

export default function Post({ title, date, slug, image }: Props) {
  return (
    <article className="flex flex-col group relative">
      <Link
        href={`/berichten/${slug}`}
        className="absolute inset-0 z-10 group"
        aria-label={title}
      />

      <Image src={image.src} alt={image.alt} hover={true} height={Height.SMALL} />

      <Column gap={Gap.NONE}>
        <h3 className="text-lg font-bold text-slate-700">{title}</h3>
        <h3 className="text-sm font-bold text-slate-500">{formatDate(date)}</h3>
      </Column>
    </article>
  )
}
