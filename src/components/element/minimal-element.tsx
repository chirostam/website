import Column from '@/components/layout/flex/column'
import React from 'react'
import Image from '@/components/image'
import { Height } from '@/components/layout/dimensions'
import { Gap } from '@/components/layout/gap'
import { slugify } from '@/lib/slugify'
import Title from '@/components/title'

export enum Side {
  LEFT,
  RIGHT,
}

interface Props {
  title: string
  image?: {
    src: string
    alt: string
    side: Side
  }
  children: React.ReactNode
}

export default function MinimalElement({ title, image, children }: Props) {
  const imageOnLeft = image?.side === Side.LEFT

  return (
    <div id={slugify(title)} className="scroll-mt-20">
      <div
        className={`flex flex-col gap-4 md:items-start ${
          imageOnLeft ? 'md:flex-row' : 'md:flex-row-reverse'
        }`}
      >
        {image && (
          <div className="md:w-1/2">
            <Image src={image.src} alt={image.alt} height={Height.EXTRA_LARGE} />
          </div>
        )}
        <div className={image ? 'md:w-1/2' : 'w-full'}>
          <Column gap={Gap.NONE}>
            <Title>{title}</Title>
            <Column gap={Gap.SMALL}>{children}</Column>
          </Column>
        </div>
      </div>
    </div>
  )
}
