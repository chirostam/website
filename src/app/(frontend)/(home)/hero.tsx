import Column from '@/components/layout/flex/column'
import { Justify } from '@/components/layout/flex/justify'
import { Gap } from '@/components/layout/gap'
import Button, { Style } from '@/components/button'
import Row from '@/components/layout/flex/row'
import { Image } from '@/components/image/image'

interface Props {
  title: string
  subtitle: string
  image: {
    src: string
    alt: string
    width: number
    height: number
  }
  links: {
    title: string
    href: string
  }[]
}

export default function Hero({ title, subtitle, image, links }: Props) {
  return (
    <section className="grid gap-4 md:gap-12 sm:grid-cols-2 sm:mx-12 my-4">
      <Column justify={Justify.CENTER} gap={Gap.SMALL}>
        <Column gap={Gap.SMALL}>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900">{title}</h1>

          <p className="text-sm md:text-md lg:text-lg font-semibold text-slate-500">{subtitle}</p>
        </Column>

        <Row gap={Gap.SMALL}>
          {links.map((link, index) => {
            const style = index === 0 ? Style.PRIMARY : Style.SECONDARY
            return (
              <Button key={`hero-link-${index}`} href={link.href} style={style}>
                {link.title}
              </Button>
            )
          })}
        </Row>
      </Column>

      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        eagerLoading={true}
      />
    </section>
  )
}
