import Image from '@/components/image'
import { Height } from '@/components/layout/dimensions'
import Link from 'next/link'

interface Props {
  title: string
  href: string
  image: {
    src: string
    alt: string
  }
}

export default function Card({ title, href, image }: Props) {
  return (
    <article className="flex flex-col group relative">
      {href.startsWith('http') ? (
        <a href={href} target="_blank" className="absolute inset-0 z-10 group" aria-label={title} />
      ) : (
        <Link href={href} className="absolute inset-0 z-10 group" aria-label={title} />
      )}

      <Image src={image.src} alt={image.alt} hover={true} height={Height.SMALL} />
      <h3 className="text-lg font-bold text-slate-700">{title}</h3>
      <h3 className="text-sm font-bold text-slate-500">{href}</h3>
    </article>
  )
}
