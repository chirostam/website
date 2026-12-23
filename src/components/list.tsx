import { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export function List({ children }: Props) {
  return <ul className="list-disc pl-6 my-2">{children}</ul>
}

export function Item({ children }: Props) {
  return <li>{children}</li>
}
