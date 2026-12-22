import { getPage } from '@/repositories/pages'
import Element from '@/components/element/element'
import { RichText } from '@/components/rich-text'
import { getImage } from '@/repositories/images'
import { InformationPage as InformationPageType } from '@/payload-types'
import { Page } from '@/lib/pages'
import { Metadata } from 'next'
import Text from '@/components/text'

export const metadata: Metadata = { title: 'Informatie' }

export default async function InformationPage() {
  const page = (await getPage(Page.INFORMATION)) as InformationPageType
  if (page.elements.length <= 0) return <Text>Geen elementen gevonden...</Text>

  return page.elements.map(async (element, index) => {
    const image = element.image ? await getImage(element.image) : undefined

    return (
      <Element
        key={`element-${index}`}
        title={element.title}
        image={image && image.url ? { src: image.url, alt: image.alt } : undefined}
      >
        <RichText data={element.content} />
      </Element>
    )
  })
}
