import React from 'react'

interface Props {
  children: React.ReactNode
}

export default function Subheading({ children }: Props) {
  return <h3 className="font-bold text-slate-700 text-sm uppercase">{children}</h3>
}
