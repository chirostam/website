import NextImage from 'next/image'

interface Props {
  src: string
  alt: string
  width?: number
  height?: number
  eagerLoading?: boolean
}

export function Image({ src, alt, width = 1280, height = 720, eagerLoading = false }: Props) {
  return (
    <NextImage
      src={src}
      alt={alt}
      loading={eagerLoading ? 'eager' : 'lazy'}
      width={width}
      height={height}
      decoding="async"
      className="rounded-md border-2 border-slate-200"
    />
  )
}
