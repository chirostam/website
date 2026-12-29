import Column from '@/components/layout/flex/column'
import Heading from '@/components/heading'
import React from 'react'
import { Gap } from '@/components/layout/gap'
import { slugify } from '@/lib/slugify'
import { Image } from '@/components/image/image'

interface Props {
  title: string
  image?: {
    src: string
    alt: string
    width?: number;
    height?: number;
  }
  children: React.ReactNode
}

export default function Element({ title, image, children }: Props) {
  return (
    <div id={slugify(title)} className="scroll-mt-20">
      <Column gap={Gap.SMALL}>
        <Column gap={Gap.NONE}>
          <Heading>{title}</Heading>
          <Column gap={Gap.SMALL}>{children}</Column>
        </Column>
        {image && <Image src={image.src} alt={image.alt} width={image.width ?? 1280} height={image.height ?? 720} maxHeight={720} />}
      </Column>
    </div>
  )
}
