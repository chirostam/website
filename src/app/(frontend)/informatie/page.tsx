import { getPage } from '@/repositories/pages'
import Element from '@/components/element/element'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { RichTextConverters } from '@/components/rich-text'
import { getImage } from '@/repositories/images'
import { InformationPage as InformationPageType } from '@/payload-types'
import { Page } from '@/lib/pages'
import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Informatie' }

export default async function InformationPage() {
  const page = (await getPage(Page.INFORMATION)) as InformationPageType

  return page.elements.map(async (element) => {
    const image = element.image ? await getImage(element.image) : undefined

    return (
      <Element
        title={element.title}
        image={image && image.url ? { src: image.url, alt: image.alt } : undefined}
      >
        <RichText data={element.content} converters={RichTextConverters} />
      </Element>
    )
  })
}
