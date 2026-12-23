import { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export default function Text({ children }: Props) {
  return <p className='my-0.5'>{children}</p>
}
