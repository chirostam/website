import Image from '@/components/image'
import { Height } from '@/components/layout/dimensions'
import Link from 'next/link'

interface Props {
  title: string;
  description: string;
  href: string;
  image: {
    src: string
    alt: string
  }
}

export default function Card({ title, description, href, image }: Props) {
  return (
    <article className="group relative flex flex-col">
      {href.includes("http") ? (
        <a href={href} target="_blank" className='absolute inset-0 z-10' aria-label={title} />
      ): (
      <Link href={href} className="absolute inset-0 z-10" aria-label={title} />
      )}

      {image && <Image src={image.src} alt={image.alt} hover={true} height={Height.SMALL} />}
      <h3 className="text-lg font-bold text-slate-700">{title}</h3>
      <p className="text-sm font-bold text-slate-500">
        {description}
      </p>
    </article>
  )
}
