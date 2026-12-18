import Image from '@/components/image'
import { Height } from '@/components/layout/dimensions'
import Link from 'next/link'

interface Props {
  title: string
  slug: string
  age: {
    minAge: number
    maxAge: number
  }
  image?: {
    src: string
    alt: string
  }
}

export default function Card({ title, slug, age, image }: Props) {
  return (
    <article className="group relative flex flex-col">
      <Link href={`/ons-team/${slug}`} className="absolute inset-0 z-10" aria-label={title} />

      {image && <Image src={image.src} alt={image.alt} hover={true} height={Height.SMALL} />}
      <h3 className="text-lg font-bold text-slate-700">{title}</h3>
      <p className="text-sm font-bold text-slate-500">
        {age.minAge} tot {age.maxAge} jaar
      </p>
    </article>
  )
}
