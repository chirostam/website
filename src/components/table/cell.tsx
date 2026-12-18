import { ReactNode } from 'react'
import { Width } from '@/components/table/width'

interface Props {
  width?: Width
  children: ReactNode
}

export function Cell({ width, children }: Props) {
  return <td className={`p-1 ${width}`}>{children}</td>
}
