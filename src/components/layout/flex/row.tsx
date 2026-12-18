import { Gap } from '@/components/layout/gap'
import React from 'react'
import { Align } from '@/components/layout/flex/align'
import { Justify } from '@/components/layout/flex/justify'

interface Props {
  gap?: Gap
  align?: Align
  justify?: Justify
  children: React.ReactNode
}

export default function Row({ gap, align, justify, children }: Props) {
  return (
    <div className={`flex sm:flex-row ${gap ?? ''} ${justify ?? ''} ${align ?? ''}`}>
      {children}
    </div>
  )
}
