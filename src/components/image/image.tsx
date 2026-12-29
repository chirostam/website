import NextImage from 'next/image'

interface Props {
  src: string
  alt: string
  width?: number
  height?: number
  maxWidth?: number | string
  maxHeight?: number | string
  eagerLoading?: boolean
}

export function Image({
  src,
  alt,
  width = 1280,
  height = 720,
  maxWidth = '100%',
  maxHeight,
  eagerLoading = false,
}: Props) {
  return (
    <NextImage
      src={src}
      alt={alt}
      loading={eagerLoading ? 'eager' : 'lazy'}
      width={width}
      height={height}
      decoding="async"
      className="h-auto w-auto self-start justify-self-start object-contain rounded-md border-2 border-slate-200"
      style={{ maxWidth, maxHeight }}
    />
  )
}
