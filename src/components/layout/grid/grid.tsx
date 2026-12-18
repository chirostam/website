import { Gap } from '@/components/layout/gap'
import React from 'react'
import { Size } from '@/components/layout/grid/size'

interface Props {
  gap?: Gap
  size?: Size
  children: React.ReactNode
}

export default function Grid({ gap, size, children }: Props) {
  return <div className={`grid ${gap} ${size}`}>{children}</div>
}
