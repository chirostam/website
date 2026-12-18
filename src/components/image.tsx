import { Height, Width } from '@/components/layout/dimensions'

interface Props {
  src: string
  alt: string
  width?: Width
  height?: Height
  hover?: boolean
}

export default function Image({
  src,
  alt,
  width = Width.AUTO,
  height = Height.MEDIUM,
  hover = false,
}: Props) {
  const outer = `rounded-md border-2 border-slate-200 ${width} ${height} overflow-hidden`
  const inner = `w-full h-full object-cover object-center transform-gpu transition-transform duration-300 ease-out`
  const zoom = 'group-hover:scale-[1.05]'

  return (
    <div className={outer}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`${inner} ${hover ? zoom : ''}`}
      />
    </div>
  )
}
