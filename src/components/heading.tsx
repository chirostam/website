import React from 'react'

interface Props {
  href?: string
  children: React.ReactNode
}

export default function Heading({ href, children }: Props) {
  return (
    <h2 id={href} className={`font-bold text-xl text-red-700 ${href ? 'scroll-mt-20' : ''}`}>
      {children}
    </h2>
  )
}
