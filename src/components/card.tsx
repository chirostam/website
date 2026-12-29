import { Height } from '@/components/layout/dimensions'
import Link from 'next/link'
import Title from '@/components/title';
import Subtitle from '@/components/sub-title';
import { DynamicImage } from '@/components/image/dynamic-image';

interface Props {
  title: string;
  description: string;
  href: string;
  image: {
    src: string
    alt: string;
    height?: Height;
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

      {image && <DynamicImage src={image.src} alt={image.alt} hover={true} height={image.height ?? Height.SMALL} />}
      <Title>{title}</Title>
      <Subtitle>
        {description}
      </Subtitle>
    </article>
  )
}
