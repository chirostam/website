import NextLink from 'next/link'
import React from 'react'

interface Props {
  href: string
  target?: string
  children: React.ReactNode
}

export default function Link(props: Props) {
  const className =
    'font-bold text-slate-500 hover:text-slate-600 underline decoration-2 decoration-dotted transition-colors duration-75 select-none cursor-pointer'

  if (props.href.includes('http')) {
    return (
      <a href={props.href} target={props.target ?? '_blank'} className={className}>
        {props.children}
      </a>
    )
  }

  return (
    <NextLink href={props.href} target={props.target ?? '_blank'} className={className}>
      {props.children}
    </NextLink>
  )
}
