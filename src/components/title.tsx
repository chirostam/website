import { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export default function Title({ children }: Props) {
  return <h3 className="text-lg font-bold text-slate-700">{children}</h3>
}
