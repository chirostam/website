import Image from '@/components/image'
import { Height } from '@/components/layout/dimensions'
import Link from 'next/link'

interface Props {
  program: {
    title: string
    slug: string
  }
  description: string
  image?: {
    src: string
    alt: string
  }
}

export default function Card({ program, description: period, image }: Props) {
  return (
    <article className="group relative flex flex-col">
      <Link
        href={`/stamblad/${program.slug}`}
        className="absolute inset-0 z-10"
        aria-label={program.title}
      />

      {image && <Image src={image.src} alt={image.alt} hover={true} height={Height.SMALL} />}
      <h3 className="text-lg font-bold text-slate-700">{program.title}</h3>
      <p className="text-sm font-bold text-slate-500">{period}</p>
    </article>
  )
}
