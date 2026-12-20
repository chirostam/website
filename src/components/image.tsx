import { Height, Width } from '@/components/layout/dimensions'
import NextImage from 'next/image'

interface Props {
  src: string
  alt: string
  width?: Width
  height?: Height
  hover?: boolean
  eagerLoading?: boolean;
}

export default function Image({
  src,
  alt,
  width,
  height = Height.MEDIUM,
  hover = false,
  eagerLoading = false
}: Props) {
  const outer = `relative group rounded-md border-2 border-slate-200 overflow-hidden ${width ?? "w-full"} ${height}`
  const inner = `w-full h-full object-cover object-center transform-gpu transition-transform duration-300 ease-out`
  const zoom = 'group-hover:scale-[1.05]'

  return (
    <div className={outer}>
      <NextImage
        src={src}
        alt={alt}
        loading={eagerLoading ? "eager" : "lazy"}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        decoding="async"
        className={`${inner} ${hover ? zoom : ''}`}
      />
    </div>
  )
}
