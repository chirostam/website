import NextLink from 'next/link'
import React from 'react'

export enum Style {
  PRIMARY = 'border-red-400 border-solid border-2 hover:bg-red-400 hover:text-white',
  SECONDARY = 'border-slate-200 border-solid border-2 hover:bg-slate-200',
}

interface Props {
  href: string
  target?: string
  style?: Style
  children: React.ReactNode
}

export default function Button({ href, target = '_self', style = Style.PRIMARY, children }: Props) {
  const className = `transition-colors flex flex-col items-center justify-center rounded-lg h-8 min-w-32 px-4 select-none cursor-pointer ${style}`

  if (href.startsWith('http')) {
    return (
      <a className={className} href={href} target={target}>
        {children}
      </a>
    )
  }

  return (
    <NextLink className={className} href={href} target={target}>
      {children}
    </NextLink>
  )
}
