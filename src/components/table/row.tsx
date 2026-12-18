import { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export function Row({ children }: Props) {
  return <tr className="even:bg-white odd:bg-slate-100">{children}</tr>
}
