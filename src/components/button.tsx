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

export default function Button({ href, target, style = Style.PRIMARY, children }: Props) {
  return (
    <a
      className={`transition-colors flex flex-col items-center justify-center rounded-lg h-8 min-w-32 px-4 select-none cursor-pointer ${style}`}
      href={href}
      target={target ?? '_self'}
    >
      {children}
    </a>
  )
}
