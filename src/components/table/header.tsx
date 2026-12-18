import { ReactNode } from 'react'
import { Width } from '@/components/table/width'

interface Props {
  width?: Width
  children: ReactNode
}

export function Header({ width, children }: Props) {
  return <th className={`text-left uppercase ${width}`}>{children}</th>
}
