import { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export default function Subtitle({ children }: Props) {
  return <p className="text-sm font-bold text-slate-500">{children}</p>
}
